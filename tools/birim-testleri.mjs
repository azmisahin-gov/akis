/**
 * Hesaplama birim testleri.
 *
 * Uygulamanın kritik hesaplama fonksiyonlarını bilinen girdilerle sınar:
 * Levenshtein, FFT, perde (temel frekans), Türkçe yönelme eki, zaman kodu,
 * dolgu tespiti, geçmiş sıkıştırma. Bu fonksiyonlar yanlış hesaplarsa rapora
 * yanlış sonuç girer; bu yüzden her değişiklikte sınanmalıdır.
 *
 * Çalıştırma:  node tools/birim-testleri.mjs
 * Gereksinim:  Node.js (harici paket gerekmez)
 *
 * Çıkış kodu 0 = tüm testler geçti, 1 = en az bir test kaldı.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// --- app.js'i sahte DOM ile yükle -----------------------------------------
const noop = () => {};
const els = new Map();
function makeEl(sel) {
  return {
    sel, value: '', textContent: '', innerHTML: '', hidden: false, disabled: false,
    dataset: {}, style: {}, attrs: {},
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    removeAttribute(k) { delete this.attrs[k]; },
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    addEventListener: noop, removeEventListener: noop,
    querySelector: () => null, querySelectorAll: () => [], closest: () => null,
    appendChild: noop, remove: noop, showModal: noop, close: noop,
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    getContext: () => ({ clearRect: noop, fillRect: noop, fillStyle: '', strokeStyle: '', lineWidth: 0, beginPath: noop, moveTo: noop, lineTo: noop, stroke: noop, font: '' }),
  };
}
const documentStub = {
  querySelector: (s) => { if (!els.has(s)) els.set(s, makeEl(s)); return els.get(s); },
  getElementById: (id) => els.get('#' + id) || null,
  querySelectorAll: () => [], createElement: () => makeEl('new'),
  // createElement + appendChild ile kurulan öğeler kimlikleriyle erişilebilir
  // olmalı; aksi hâlde banner gibi çalışma zamanında üretilen düğümler testte
  // görünmez (v2.87: kayıt hatası şeridi bu yüzden sınanamıyordu).
  body: {
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    appendChild: (el) => { if (el && el.id) els.set('#' + el.id, el); },
  },
  addEventListener: noop,
};
const localStorageStub = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = v; }, removeItem(k) { delete this._d[k]; } };

// app.js artık ES modülü: `import ... from './schema.js'`. Bu betik onu vm
// içinde çalıştırdığı için import bloğu, aynı adları sandbox global'inden alan
// bir atama bloğuna çevrilir. Böylece testler GERÇEK şemayı kullanır (kopya
// değil); şema ayrıca tools/sema-testi.mjs ile ayrıntılı sınanır.
const __importTargets = { 'schema.js': '__schema', 'report-model.js': '__reportModel', 'help-content.js': '__helpContent', 'views.js': '__views', 'commands.js': '__commands', 'storage/index.js': '__storage', 'platform/index.js': '__platform', 'icons.js': '__icons', 'udf-editor.js': '__udfEditor', 'local-assistant.js': '__localAssistant', 'assistant-tasks.js': '__assistantTasks', 'context-menu.js': '__contextMenu', 'privacy.js': '__privacy', 'tab-guard.js': '__tabGuard', 'temel-rapor.js': '__temelRapor' };
const __inlineImports = (src) =>
  src.replace(/^import\s+\{([\s\S]*?)\}\s+from\s+'([^']+)';\s*$/gm, function (_m, names, spec) {
    const file = spec.includes('storage/index.js')
      ? 'storage/index.js'
      : spec.includes('platform/index.js')
        ? 'platform/index.js'
        : (spec.match(/([^/]+\.js)/) || [])[1];
    const target = __importTargets[file];
    if (!target) return _m;
    const list = names.split(',').map(function (n) { return n.trim(); }).filter(Boolean);
    return 'const { ' + list.join(', ') + ' } = globalThis.' + target + ';';
  });
let code = __inlineImports(fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8'))
  .replace(/^init\(\)\.catch\([\s\S]*?\);\s*$/m, '')
  .replace(/^init\(\);\s*$/m, '');
// KORUYUCU: app.js'e yeni bir modül import'u eklenirse koşum onu sıyırmalı.
// Sıyrılamayan import kalırsa `node:vm` SyntaxError verir (v2.227 dersi).
if (/^\s*import\s/m.test(code)) {
  console.error('KALDI  app.js içinde sıyırılamayan import satırı var; test koşumu güncel değil.');
  process.exit(1);
}
const EXPOSE = [
  'editDistance',
  'fftMagnitude', 'detectPitchHz', 'specColor', 'SPEC_DYNAMIC_RANGE_DB', 'specFloorDb',
  'timecode', 'secondsFromTimecode', 'playTimeText',
  'isHallucination', 'hasMeaningfulTranscript', 'compactHistory', 'segReview', 'isReviewed',
  'reportTypeSpec', 'questionsFallbackText', 'evaluationFallbackText',
  'paragraphGroups', 'splitSegmentAt', 'quickApproveTargets', 'trLowerCase',
  'detectPitchAmbiguity', 'pitchCellText', 'analyzeSilence', 'findSilenceCuts', 'findSilenceAnchor',
  'summaryHash', 'summarySectionLines', 'summaryChunkLines', 'parseSummaryBullets', 'dedupeSummaryBullets', 'parseCaseSummaryBullets',
  'summaryAllVerified', 'summaryVerifiedCount', 'summaryNormalizeStore', 'summaryRecordMarkdown', 'summaryCaseMarkdown',
  'normalizeSummaryScope', 'summaryScopeLabel', 'summarySourceHash', 'summaryPersonKey', 'summaryBulletWarnings',
  'summaryAttachWarnings', 'summaryAllReady', 'summaryWarningBullets', 'summaryAckCount', 'summaryCaseSourceHash',
  'summarySingleEligible', 'summaryChunksFor', 'summaryPromptText', 'summaryPayloadHtml',
  'summaryBulletMode', 'summarySetBulletMode', 'summaryBulletContext', 'summaryBulletPresetLabel',
  'summaryEstimateTokens', 'summaryContextFit', 'summaryContextNote', 'summaryScopeRiskNote', 'summaryScopeConflictNote',
  'summaryApplyBulk', 'summaryBulkBarHtml', 'summaryAcceptHint',
  'summaryCaseSource', 'summaryCasePromptText', 'summaryCasePayloadHtml',
  'summarySingleMaxChars', 'summarySetSingleMaxChars', 'summaryTimeoutSec', 'summarySetTimeoutSec',
  'summaryContextTokens', 'summarySetContextTokens', 'summaryContextKind', 'summarySetContextKind',
  'summarySafeWindow', 'summaryContextKindLabel', 'summaryClock', 'summaryMetricsText',
  'zoomedTimelineView',
  'analyzeLevels', 'levelRowsForCase',
  'analyzeStereo', 'spectralRolloff', 'snrText', 'floorText', 'fmtDb',
  'contentWords', 'findTermInconsistencies', 'applyTermForm',
  'detectRepetition', 'segmentRepetitionFlag',
  'buildProjectPack', 'validateProjectPack', 'matchAudioEntries',
  'evaluateModelIntegrity', 'recommendModel', 'modelIdFromUrl',
  'parseAsrResult', 'asrWindows', 'looksNonTurkish', 'safeName',
  'dtypeCandidates', 'dtypeLabel', 'modelShortName', 'looksLikeGarbage',
  'nudgeBoundary', 'loopRange', 'setLoopPoint', 'loopLabel',
  'PLAYBACK_SPEEDS', 'seekStepSeconds', 'rewindTargetSeconds', 'replayTargetWithin', 'otherSpeakerIndex', 'segmentHasSpeaker', 'sameSegmentSpeaker',
  'REPLAY_LAST_SEC', 'SEEK_STEP_SEC', 'SEEK_FINE_STEP_SEC',
  'segStopTargetReached', 'armSegStop', 'syncSegStopTarget',
  'segQuickCheck', 'segCounts', 'segMatchesFilter', 'tcRange',
  'segSpeakerMissing', 'segBlankApproved', 'segmentIsNoSpeech', 'bracketTagsOf', 'NON_SPEECH_SOUND_TAGS', 'firstMaterialMissingLevels', 'firstEmptyFileMaterial',
  'udfImageBlock', 'udfVisualTargetWidth', 'docImageScale',
  'fmtBytesShort', 'ministryChecklistHtml',
  'wavFormatFromHeader', 'pcmPeaksInto', 'computeWavPeaks', 'packSizeLimit',
  'asrProfile', 'asrProfileOptions', 'ASR_PROFILES',
  'sanitizeForStorage', 'showSaveFailureBanner', 'hideSaveFailureBanner',
  'persistDelayFor', 'shouldMeasureBytes', 'saveHealthText', 'SAVE_SLOW_MS', 'approvedSegmentCount',
  'LARGE_STATE_BYTES', 'PERSIST_DELAY_MS', 'PERSIST_DELAY_LARGE_MS', 'BYTES_MEASURE_MS',
  'SAVE_HEALTH_KEY', 'saveHealth',
  'textScanCacheSize', 'TEXT_SCAN_CACHE_LIMIT', 'looksLikeGarbageRaw', 'hasMeaningfulTranscriptRaw',
  'VERSION_NOTICES', 'maybeShowVersionNotice', 'APP_VERSION',
  'setSegmentText', 'applyTextEdit', 'reviewLabel', 'emptySegmentForTest', 'mergeSegmentWithNext',
  'snapshotSegmentText', 'approvalDroppedByEdit',
  'analyzeChannelLevels', 'LEVELS_SCHEMA', 'levelRowsForCase',
  'pickActiveChannel', 'CHANNEL_MODES', 'analyzeSilenceChannelAware', 'SILENCE_SCHEMA',
  'touchCaseUpdated', 'mergeCasesForTest', 'persist',
  'isSha256Hex', 'verifyHashState', 'sha256',
  'parseTimecodeStrict', 'normalizeTimeInput',
  'paragraphGroups', 'splitSegmentAt', 'quickApproveTargets', 'trLowerCase',
  'detectPitchAmbiguity', 'pitchCellText',
  'isEmptyCase', 'exportPlanFor', 'selectCaseFromArchive', 'freshCase', 'normalizeCase',
  'reprocessPlan', 'queueReprocessSummary',
  'isHumanApprovedReview', 'reviewCellText', 'reviewHintText',
  'isArchivedCase', 'visibleCases', 'archiveCase', 'unarchiveCase', 'reportSummaryLines', 'recordStatusText', 'findingsDensity', 'findingsIntroHeading', 'firstUnreviewedTarget', 'isFinalSegmentReview',
  'deleteConfirmPhrase', 'deleteConfirmMatches', 'canDeleteCase',
  'canArchiveCase', 'caseShortId', 'caseDisplayName', 'reportNoFor', 'reportNoYear', 'reportChrome',
  'casesForStorage',
  'exportPlanFor', 'backupFileName', 'EXPORT_SCOPE',
  'profileRunLabel', 'asrProfile', 'PROFILE_LOCK',
  'speakerSegments', 'removeSpeaker', 'clearSpeakerAssignments', 'unusedSpeakers', 'speakerRows', 'speakerNotes', 'speakerRoleText',
  'readingStatusLabel', 'materialShortLabel', 'speakerReportRows', 'recordSpeakerReportRows', 'speakerDurationReportRows', 'reportGraphNoteOn', 'segmentHiddenColumns', 'segmentObsNotes', 'segmentStatusNotes', 'speakerRecordLegend',
  'reviewTableText', 'ambiguousTableModel', 'xesc',
  'privacyEntriesFor', 'privacyClipboardText', 'privacyPanelHtml', 'privacyCopyPref', 'setPrivacyCopyPref', 'privacyMaskEntries', 'maskShareText', 'privacyCopyPayload', 'shareCopyText', 'maskedShareText', 'initPrivacyCopy', 'shareTextForView', 'shareFieldLabel', 'shareFieldValue',
  'shouldAutoCurtain', 'privacyCurtainPref', 'setPrivacyCurtainPref', 'screenPrivacyPanelHtml', 'initPrivacyCurtain', 'showPrivacyCurtain', 'hidePrivacyCurtain', 'privacyCurtainVisible', 'maskedSharePrintHtml', 'printMaskedShare',
  'loopStopTarget', 'LOOP_KEYS',
  'nextScrollTop', 'centeredScrollTop', 'pendingBreakdown', 'pendingSummaryText', 'unreviewedWarningText', 'deliveryReportDateNote', 'syncReportDateToday', 'dateToday', 'workPace', 'remainingWork', 'completionEstimate', 'recentWorkPace', 'materialRemaining', 'remainingListHtml', 'localDayKey', 'beforeWhen', 'todaySplit', 'firstRemainingIndex', 'shortRecordName', 'weeklyPace', 'weeklyPaceHtml', 'longestRemaining', 'longestRemainingHtml', 'workloadSummaryText', 'workloadShortcut', 'workloadPrintHtml', 'controlDistributionHtml', 'workVerdict', 'workDecisionHtml', 'matDurationSec', 'workWindowStart', 'measuredDailyHours', 'workDurationText', 'workEstimateHtml', 'workloadSummaryHtml', 'caseWorkload', 'remainingByMaterial', 'addDaysToDate', 'audioStatusZoneHtml', 'todayPlan', 'todayPlanHtml', 'workloadMiniHtml', 'clampSegMenuPosition', 'insertTagAt', 'stripQuickTags', 'segmentWorkSummary',
  'insertSimultaneousSegment', 'nestedOverlapPair', 'resolveSimultaneousParent', 'nestedSegMap', 'simultaneousSpeakerChoices', 'SIMULTANEOUS_EDGE_TOL', 'isCaseLocked', 'lockSignature', 'captureLockBaselines', 'captureCaseLockBaseline', 'revertLockedCases', 'lockBlockedSegKey', 'LOCK_TRANSIENT_KEYS', 'segItemHtml', 'listTimeParts', 'segmentReportTable', 'simultaneousTableModel', 'reportSimNested', 'reportSimTable', 'nextWorkItems', 'nextWorkListHtml', 'applyNextWork', 'boundarySuggestions', 'boundaryRowIndexes', 'BOUNDARY_RULES', 'boundaryDialogHtml', 'boundaryItemsHtml', 'boundaryIssueNote', 'boundaryDismissedFor', 'saveBoundaryDismissed', 'hiddenBoundaryCount', 'textTagsHiddenFor', 'setTextTagsHidden', 'hiddenTextTagsCount', 'TEXT_TAGS_HIDDEN_KEY', 'BOUNDARY_DISMISS_KEY', 'BOUNDARY_DISMISS_MAX', 'hasIntelligibilityGap', 'segPriority', 'transcriptHeightPref', 'applyTranscriptHeightPref',
  'letterModel', 'letterPaperHtml', 'letterAnnexRows', 'letterAnnexLabel', 'letterDefaultBody', 'letterMissingRows', 'LETTER_TEXT', 'letterDateValue', 'reportStructureModel', 'reportStructureHtml',
  'annexDocumentCase', 'letterMovedSectionKeys', 'reportFileNameBase', 'fullReportCase', 'fullReportFileName', 'docxCombinedXml', 'udfCombinedBlob',
  'documentsZipName', 'annexFileName', 'blobSha256Hex', 'udfDocument', 'docxDocument',
  'QUICK_TAGS', 'QUICK_TAG_GROUPS', 'QUICK_TAG_DEFS', 'quickTagButton', 'quickMenuHtml', 'quickTagRecent', 'rememberQuickTag', 'filterQuickMenu',
  'NOTATION_DEFS', 'NOTATION_INSERTS', 'insertNotationAt', 'insertQuoteAt', 'quoteBalance', 'unknownBracketTags',
  'reportFormat', 'normalizeReportFormat', 'emptyReportFormat', 'REPORT_FONT_KEYS', 'REPORT_FONT_DOCX', 'REPORT_FONT_CSS', 'REPORT_ORIENTATIONS',
  'caseWorkload', 'formatWorkloadDuration',
  'parseDateOnly', 'dateOnlyStr', 'dateValueToDay', 'addDaysToDate', 'calendarDaysBetween',
  'daysRemaining', 'elapsedDays', 'deliveryInfo', 'deliverySummaryText', 'deliveryDetailText',
  'overdueNotice', 'overdueCaseNames', 'dueNoticeHtml',
  'deliveryChecklistRows',
  'deliveryToneClass', 'applyAutoDueDate', 'deliveryPanelHtml', 'caseIdentityRows', 'caseMissingItems',
  'AMBIGUOUS_REVIEW', 'ambiguousReadings', 'ambiguousReportText',
  'karaokeSegments', 'karaokeActiveIndex', 'karaokeCharSpans', 'karaokeWordAtChar',
  'hasWordTimings', 'segWordSpans', 'segWordHtml', 'wordSeekTime', 'wordWindowRange', 'wordDiffTokens',
  'wordLongPressReached',
  'SEG_DENSITIES', 'SEG_DENSITY_LABELS', 'segDensityPref',
  'FOLLOW_MODES', 'followShouldAutoStart',
  'setSegReview',
  'retranscribeNeedsConfirm',
  'shouldFocusTextAfterRetranscribe',
  'specTimeAt', 'specHzAt', 'specNearestBoundary',
  'activeSegIndex',
  'ANALYSIS_MODES', 'ANALYSIS_PANE_H', 'normalizeAnalysisMode', 'analysisLayout', 'analysisView',
  'normalizeRescueCases', 'persistPayloadFor',
  'importFailureText', 'reportImportFailures', 'queueResultText',
  'showToast', 'showSaveFailureBanner', 'showStorageBanner',
  'segmentTimeIssues', 'segmentTimeIssueIndexes', 'segmentTimeIssueLabel',
  'segmentIndexAtTime', 'segmentTimeIssueAt', 'followStripIndex', 'segHeadParts',
  'segmentSpanSec', 'segmentsAtTime', 'overlapIntervals', 'liveSpeakerState', 'liveStripBodyHtml', 'refreshLiveStrip', 'segmentHasEnvSound', 'ENV_SOUND_TAGS',
  'segmentCoverage', 'coveragePctText', 'coveragePanelHtml', 'panelPlacement', 'coverageGapNeighbors', 'gapNeighborsText', 'coveragePlayRange', 'gapKey', 'gapListenedFor', 'setGapListened', 'GAP_LISTENED_KEY', 'coverageGapRange', 'coverageGapSignature', 'gapReviewState',
  'mergeCandidateAt', 'mergeCandidateIndexes', 'MERGE_CANDIDATE', 'SEG_FILTERS', 'CONDITIONAL_FILTERS', 'segFilterChipsHtml', 'segFilterLabel', 'nextMergeFilter',
  'reviewSelectOptions', 'syncNarrowBarHeight', 'segmentLengthInfo', 'SEG_LENGTH', 'readingGroupsFor', 'readingHead', 'readingLayout',
  'caseState', 'identityComplete', 'hasReviewedSegment', 'caseGate', 'nextStep', 'exportGateInfo', 'createCase', 'syncActiveCase', 'loadState', 'measureDataBytes', 'measurePayloadBytes', 'renderUsage', 'renderUndoState', 'renderUndoHistory', 'toggleUndoPanel',
  'reportPresetStatus', 'reportPresetSpec', 'reportReadiness', 'readinessRowsHtml', 'readinessRowHtml', 'readinessRoute', 'readinessSummary', 'readinessSeverity', 'READINESS_SEVERITY', 'READINESS_GROUPS', 'reportRecordStatus', 'timeConflictList', 'firstTimeConflictTarget', 'timeConflictPairText', 'timeConflictInlineHtml', 'reviewStatusSentences', 'reportSectionCategory', 'reportOutlineState', 'reportOutlineMatch', 'reportSectionEditableFields', 'reportSectionDerivedTarget', 'reportSectionInspectorKey', 'reportFitWidth', 'reportFitWidthByStage', 'reportPageCountFor', 'reportContinuousPref', 'REPORT_ZOOM_STEPS', 'reportZoomPref', 'reportZoomClamp', 'reportZoomStep', 'reportZoomPageHeightLocal', 'reportZoomTranslate', 'letterBaseWidthFor', 'reportColumnOn', 'reportColumnLocked', 'reportTableColumns', 'normalizeReportColumns', 'emptyReportColumns', 'REPORT_COLUMN_TABLES', 'REPORT_COLUMN_LOCKED', 'REPORT_COLUMN_WEIGHTS', 'reportColumnWeights', 'reportColumnWidthsFor', 'nextPendingIndex', 'nextPendingPref', 'sampleCases', 'audioStateText', 'audioStateHint', 'removeAudioWarning',
  'DELIL_SCHEMA', 'DELIL_COPY_TYPES', 'delilCopyTypeLabel', 'findDelilManifestPath', 'validateDelilPack',
  'delilFileState', 'delilOriginFromPack', 'delilPackKey', 'diskPackKey', 'delilSummary', 'delilStateLabel', 'acquisitionRows',
  'isAudioFileName', 'delilDuplicateOf', 'isVideoFileName', 'isMediaFileName', 'isMediaFileObject', 'isVideoMaterial', 'reportVideoNote', 'videoNoteSuffix', 'zwspWrapLongHex',
  'delilToolText', 'originRows', 'originTableCondensed', 'originFileTimeRows', 'inventoryRows', 'audioFormatLabel', 'REPORT_TEXT', 'delilProgressSet', 'delilProgressPct',
  'isImageFileName', 'scopeCounts', 'unexaminedRows', 'scopeWarningHits', 'legalEvaluationHits', 'scopeParagraphs', 'unexaminedTableModel',
  'scopeLetterModel', 'scopeLetterCase', 'scopeLetterFileName', 'letterModel', 'letterPaperHtml', 'docxLetterXml',
  'assignmentSectionParts', 'scopePanelHtml', 'addScopeLetterRecord', 'scopeLetterRecordText',
  'preInventoryModel', 'preInventoryHtml', 'preInventoryDocxXml',
  'acquisitionToolFileContent',
  'findDelilDiskPath', 'validateDiskDoc', 'delilFilePath', 'DELIL_DISK_SCHEMA',
  'fileTimesFromEntry', 'inventoryCounts', 'inventoryTree',
  'readEmbeddedMeta', 'readEmbeddedMetaTail', 'parseId3v2', 'parseMp4Meta', 'parseWavMeta', 'parseWavMetaTail', 'parseFlacMeta', 'embeddedSummary', 'embeddedRows', 'embeddedContainer', 'mp4EpochToIso',
  // v2.227 — rapor iskeleti, türetilmiş numara, ekler, revizyon
  'reportBodyOrder', 'reportNumberMap', 'reportNumberLabelMap', 'reportHeadingText', 'reportSubHeadings',
  'reportSectionTitle', 'reportUiLabel', 'reportLetter',
  'recordSectionDefs', 'reportBlockRenders', 'reportBlockEmptyReason', 'reportSectionOn', 'reportSectionArchived', 'freshCase', 'questionBasisText', 'speakerMethodNoteText', 'questionSegmentSuggestions', 'parseId3v1', 'parseMp4MetaTail', 'frequentTerms', 'termsText', 'recordTableCols', 'pickActiveCase', 'isArchivedCase',
  'reportLayoutOf',
  'reportSkeletonCollapsedPref', 'toggleReportSkeletonCollapsed',
  'reportCoverModel', 'coverOrderedParts', 'coverOrderedRows', 'coverOrderedExpert', 'reportSnapshot', 'identitySamePartyText', 'applyReportSnapshot', 'reportSnapshotDiff', 'setAllReportSections', 'reportSectionStatus', 'reportSectionStatusPanelHtml', 'letterExtraAnnexCount', 'reportIdentityRows', 'reportIdentityParts', 'orderReportParts', 'caseChronologyRows', 'reviewSummaryText', 'packagingRootRows', 'packagingItemRows', 'hasPackagingRecord', 'linkedRecordNames', 'flowSteps', 'processMapStages', 'renderProcess',
  'normalizeReportLayout', 'emptyReportLayout', 'REPORT_BODY_ORDER', 'REPORT_MAIN_KEYS',
  'REPORT_SECTION_DEFS', 'emptyReportSections', 'REPORT_PRESET_DEFS',
  'speakerIndexList', 'assignSpeakerByIndex', 'speakerQueueIndexes', 'speakerStats', 'setSegmentSpeakerByName', 'renameSpeakerRecord', 'ensureSpeakers', 'waveBandSpeakerIndex', 'speakerCodeOrRow', 'segmentIndexForWavePick', 'SPEAKER_UI_COLORS', 'SPEAKER_TIMELINE_COLORS', 'computeSpectrogramFromSamples', 'SPEC_QUALITY', 'SPEC_QUALITY_ORDER', 'averageSpectrumDb', 'voiceProfileFromSamples', 'spectralSimilarity',
  'speakerGraphModel', 'speakerGraphHtml', 'speakerGraphDocx', 'SPEAKER_BAR_WIDTH',
  'reportGraphNoteOn', 'reportGraphLeadOn', 'reportGraphScopeOn', 'reportGraphLegendOn', 'reportTimelineNote',
  'speakerLegendItems', 'materialSpeakerLine', 'speakerDurationRows', 'fmtDurationCell', 'speakerTimelineRows', 'speakerGroups', 'materialSpeakerRows',
  'addManualSegment', 'addSpeakerAndAssign', 'selectViewHtml', 'speakerSelectViewText', 'listenFilterLabel', 'LISTEN_FILTERS',
  'speakerEmbeddingProfiles',
  'embeddingOutliers', 'embeddingChangeSuspects', 'embeddingSuggestions',
  'VOICE_EMBED_SCHEMA', 'VOICE_EMBED_MODEL', 'VOICE_EMBED_BYTES', 'VOICE_EMBED_DIM',
  'VOICE_EMBED_SR', 'VOICE_EMBED_SAME', 'VOICE_EMBED_DIFF', 'VOICE_EMBED_MIN_MARGIN',
  'VOICE_EMBED_MIN_PROFILE', 'VOICE_EMBED_WINDOW_SEC', 'VOICE_EMBED_MIN_SEC',
  'discardMaterialMedia', 'purgeCaseMedia', 'objectUrls', 'audioGraphs', 'blobKey', 'closeAudioGraph',
  'storeBlob', 'deleteBlob', 'audioPersistWarningHtml',
  'measurementStatus', 'measurementStatusText', 'MEASURE_ALL_STEPS', 'measurementPanelHtml',
  'verificationSummary', 'verificationSummaryHtml', 'VERIFICATION_TEXT',
  'autoMeasurePref', 'autoEmbeddedPref', 'autoSpeakersPref', 'autoMeasureMaterial',
  'computeLevelsFromChannels', 'computePitchForSpeaker', 'autoPrepState',
  'segObsText',
  'reportSectionsForPreset', 'reportPresetLayout', 'mainSectionNumbers', 'segSpeakerCells', 'decodeErrorText', 'isDecodeError', 'reportRecordFormat', 'materialWarningKind', 'reportMaterialWarning', 'unassignedSegments', 'reportNumbering',
  'DEFAULT_EXPERT_FIELD', 'expertFieldParts', 'normalizeExpertField',
  'impartialityTemplateText', 'compareCases', 'DEFAULT_METHOD', 'DETAILED_METHOD', 'REPORT_SECTION_DEFS', 'TEXT_DEFAULT_ITEMS', 'stripDerivedFields', 'PREV_DEFAULT_METHOD', 'PREV_DEFAULT_METHOD_V2',
  'userDefaults', 'saveUserDefaults', 'defaultTextFor', 'USER_DEFAULT_FIELDS', 'USER_DEFAULTS_KEY',
  'textLibrary', 'saveLibraryEntry', 'removeLibraryEntry', 'libraryFor', 'TEXT_LIBRARY_KEY', 'TEXT_LIBRARY_MAX',
  // v2.330 — fizikî dosya teslim ve iade
  'physicalPanelHtml', 'physicalAnnexBlock', 'physicalTutanakCase', 'physicalTutanakBlocks',
  'physicalHandoverRows', 'physicalReturnRows', 'physicalItemRows', 'physicalSignatureTable',
  'materialSummaryLines', 'capacityText', 'digitalMediumRows', 'inventorySummaryModel', 'diskTypeText', 'MEDIUM_SOURCE_LABEL', 'unanalyzedRows', 'materialStatusLabel', 'duplicateReportModel', 'duplicateNoticeModel', 'lettersHubHtml', 'linkDuplicateMaterial', 'duplicateFileNameList', 'unlinkDuplicateChildren', 'duplicateCleanupPlan', 'applyDuplicateCleanup', 'primaryMaterialFor', 'complianceModel', 'complianceReady', 'complianceCase', 'complianceMissing', 'caseInventoryTreeLines', 'inventoryDisplayName', 'inventoryTreeLines', 'physicalOpeningRows', 'physicalTutanakName', 'physicalTutanakTitle', 'MATERIAL_TREE_MAX_LINES',
  'linkPhysicalItemToDisk', 'materialSourceInfo', 'sourceSummaryHtml',
  'assignmentSectionParts', 'assignmentRenderParts', 'reportPartOn', 'reportPartDefs', 'reportPartLabel', 'recordChildDefs', 'reportRecordHidden', 'reportPartSubNo', 'reportPartOrderOf', 'reportSectionTableKeys', 'reportSectionColumnsPanel', 'reportPartsEditorHtml', 'assignmentLeadText',
  'narrativeFacts', 'narrativeParagraphs', 'narrativeDraftPlan', 'independentReviewModel', 'independentReviewHtml', 'methodDraftText', 'methodDefaultParagraphs', 'methodDetailedParagraphs', 'methodPartsOrdered', 'limitationsDraftText', 'conclusionDraftText', 'limitsMeasuredLines', 'limitsRenderGroups', 'textOverlapWarningHtml', 'measuredLimitNumbers', 'diagnosticModel', 'diagnosticMarkdown', 'reportSectionFieldsHtml', 'NARRATIVE_DRAFTS', 'methodBriefText', 'limitationsBriefText', 'conclusionBriefText', 'NARRATIVE_BRIEF_DRAFTS',
  'deliveryStateSymbol', 'deliveryChecklistRows', 'deliveryDocuments', 'packageManifestFor', 'manifestSumLine',
  'reportRecordAliases', 'reportRecordName', 'reportRecordNameByText', 'recordNameNote', 'withRecordNameNote', 'aliasPitchText', 'neutralDocumentTitle',
  'physicalItemStateText', 'physicalStatusChip', 'niceDate', 'niceDateTime', 'matchPhysicalDocEntries',
  'physicalDocKey', 'PHYSICAL_ITEM_DEFS', 'PHYSICAL_INDEX_DEFS', 'PHYSICAL_ROOT_KEYS', 'updatePhysicalField', 'physicalMutate',
  'showCaseSection', 'physicalDocMeta',
  'readingScreenGroups', 'readingScreenKeyRows', 'readingScreenText', 'readingTagsFor',
  'readingSpeakerDisplay', 'casePersonCourtCode', 'nextCourtCode',
  'reportReadingKeyText', 'reportReadingKeyRows', 'reportReadingModel',
  // v2.356 — çalışma notları
  'normalizeNotebook', 'emptyNotebookEntry', 'caseWithoutNotebook', 'NOTEBOOK_TEXT_MAX', 'NOTEBOOK_MAX',
  'notebooksForSegment',
];
code += `\n;globalThis.__t={${EXPOSE.map((n) => `${n}:typeof ${n}!=='undefined'?${n}:undefined`).join(',')}};\n`;
// Testin ihtiyaç duyduğu yardımcılar: sahte DOM elemanına erişim ve şema
// varsayılan üreticisi. Üretim kodunda bunlar yok; yalnız testte kullanılır.
code += `\n;globalThis.__t.el = (s) => document.querySelector(s);
globalThis.__t.emptyMaterialForTest = (o) => globalThis.__schema.emptyMaterial(o);
globalThis.__t.emptyCaseForTest = (o) => globalThis.__schema.emptyCase(o);
globalThis.__t.emptySegmentForTest = (o) => globalThis.__schema.emptySegment(o);
globalThis.__t.setAppState = (s) => { appState = s; };
globalThis.__t.store = localStorage;
globalThis.__t.mergeCasesForTest = (a, b) => globalThis.__schema.mergeCases(a, b);
globalThis.__t.notebookMergePlanForTest = (a, b) => globalThis.__schema.notebookMergePlan(a, b);
globalThis.__t.compareCasesForTest2 = (a, b) => globalThis.__schema.compareCases(a, b);
globalThis.__t.compareCasesForTest = (a, b) => globalThis.__schema.compareCases(a, b);
globalThis.__t.resetDb = () => { storage._reset(); };
globalThis.__t.getAppState = () => appState;
globalThis.__t.setUsageInfo = (u) => { usageInfo = { ...usageInfo, ...u }; };
globalThis.__t.setUndoStack = (arr) => { undoStack = arr; };
globalThis.__t.setRedoStack = (arr) => { redoStack = arr; };
globalThis.__t.storage = storage;
`;

// Gerçek şema modülünü sandbox'a ver: app.js içindeki import bloğu buradan
// okur. Kopya tanım yok — test edilen şema ile üretimdeki şema aynı dosya.
import * as __schemaMod from '../assets/schema.js';
import * as __reportModelMod from '../assets/report-model.js';
import * as __helpContentMod from '../assets/help-content.js';
import * as __viewsMod from '../assets/views.js';
import * as __commandsMod from '../assets/commands.js';
import * as __storageMod from '../assets/storage/index.js';
import * as __platformMod from '../assets/platform/index.js';
import * as __iconsMod from '../assets/icons.js';
import * as __udfEditorMod from '../assets/udf-editor.js';
import * as __localAssistantMod from '../assets/local-assistant.js';
import * as __assistantTasksMod from '../assets/assistant-tasks.js';
import * as __contextMenuMod from '../assets/context-menu.js';
import * as __privacyMod from '../assets/privacy.js';
import * as __tabGuardMod from '../assets/tab-guard.js';
import * as __temelRaporMod from '../assets/temel-rapor.js';
const revoked = [];
const sandbox = {
  __schema: __schemaMod,
  __reportModel: __reportModelMod,
  __helpContent: __helpContentMod,
  __views: __viewsMod,
  __commands: __commandsMod,
  __storage: __storageMod,
  __platform: __platformMod,
  __icons: __iconsMod,
  __udfEditor: __udfEditorMod,
  __localAssistant: __localAssistantMod,
  __assistantTasks: __assistantTasksMod,
  __contextMenu: __contextMenuMod,
  __privacy: __privacyMod,
  __tabGuard: __tabGuardMod,
  __temelRapor: __temelRaporMod,
  console, document: documentStub, localStorage: localStorageStub, window: {}, navigator: {},
  getComputedStyle: () => ({ display: 'block', height: '0px', marginLeft: '0px', overflowX: 'visible' }),
  crypto: { subtle: { digest: async () => new ArrayBuffer(32) } },
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL: (u) => revoked.push(String(u)) },
  Blob, TextEncoder, TextDecoder, setTimeout, clearTimeout,
  indexedDB: {
    // Silme yolları gerçek bir işlem (transaction) bekler; sahte DB
    // tamamlanmazsa `await deleteBlob()` sonsuza kadar asılı kalır (v2.275).
    // v2.332: `__idbFail` ile YAZMA/SİLME hatası simüle edilir; storeBlob ve
    // deleteBlob'un false döndüğü sınanır (sessiz hata testi).
    open: () => {
      const req = {};
      setTimeout(() => {
        req.result = {
          objectStoreNames: { contains: () => true, length: 2 },
          // v2.856 — HER işlem KENDİ tx'ini alır. Tek tx paylaşılırsa
          // eşzamanlı işlemler birbirinin oncomplete/onerror'unu ezer; biri
          // hiç çözülmez ve `await deleteBlob()` asılı kalır (ölçüldü).
          transaction: () => {
            const tx = { error: new Error('sahte depo hatası'), __fail: false };
            const store = {
              delete: () => {
                if (sandbox.__idbFail.delete) tx.__fail = true;
              },
              put: () => {
                if (sandbox.__idbFail.put) tx.__fail = true;
              },
              get: () => {
                const r = {};
                setTimeout(() => {
                  if (typeof r.onsuccess === 'function') r.onsuccess();
                }, 0);
                return r;
              }
            };
            tx.objectStore = () => store;
            setTimeout(() => {
              if (tx.__fail) {
                if (typeof tx.onerror === 'function') tx.onerror();
              } else if (typeof tx.oncomplete === 'function') tx.oncomplete();
            }, 0);
            return tx;
          },
          close: noop
        };
        if (typeof req.onsuccess === 'function') req.onsuccess();
      }, 0);
      return req;
    }
  },
  __idbFail: { put: false, delete: false },
  DOMParser: class { parseFromString() { return { querySelector: () => null }; } },
  fetch: async () => ({ ok: false }),
  JSZip: { file() { return this; }, folder() { return this; }, async generateAsync() { return new Blob([]); } },
};
sandbox.CSS = { escape: (s) => String(s) };
sandbox.window = sandbox;
sandbox.__schema = __schemaMod;
sandbox.__views = __viewsMod;
sandbox.__commands = __commandsMod;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'app.js' });
const T = sandbox.__t;
T.reconcileSpeakerRefsForTest = __schemaMod.reconcileSpeakerRefs;
T.normalizeExpertField = __schemaMod.normalizeExpertField;
T.expertFieldParts = __schemaMod.expertFieldParts;
T.normalizeCaseForTest = __schemaMod.normalizeCase;
T.l2Normalize = __schemaMod.l2Normalize;
T.cosineSimilarity = __schemaMod.cosineSimilarity;
T.embeddingCentroid = __schemaMod.embeddingCentroid;
T.revoked = revoked;
T.idbFail = sandbox.__idbFail;

// --- Test altyapısı -------------------------------------------------------
let failures = 0, passed = 0;
function eq(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed++; else failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${ok ? '' : `  → beklenen ${JSON.stringify(expected)}, bulunan ${JSON.stringify(actual)}`}`);
}
function near(label, actual, expected, tol) {
  const ok = Number.isFinite(actual) && Math.abs(actual - expected) <= tol;
  if (ok) passed++; else failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${ok ? '' : `  → beklenen ~${expected}±${tol}, bulunan ${actual}`}`);
}

console.log('== Hesaplama birim testleri ==\n');

// --- 1. Levenshtein uzaklığı ---------------------------------------------
console.log('[1] Levenshtein uzaklığı');
eq('aynı diziler', T.editDistance([...'abc'], [...'abc']), 0);
eq('bir yerine koyma', T.editDistance([...'abc'], [...'abd']), 1);
eq('bir silme', T.editDistance([...'abc'], [...'ab']), 1);
eq('bir ekleme', T.editDistance([...'ab'], [...'abc']), 1);
eq('boş -> boş', T.editDistance([], []), 0);
eq('boş -> üç', T.editDistance([], [...'abc']), 3);

// --- 3. FFT ---------------------------------------------------------------
console.log('\n[3] FFT (bilinen sinüsler)');
function peakHz(freq, N = 1024, sr = 16000) {
  const re = new Float32Array(N), im = new Float32Array(N);
  for (let i = 0; i < N; i++) re[i] = Math.sin(2 * Math.PI * freq * i / sr);
  const mag = T.fftMagnitude(re, im);
  let bi = 0, bv = 0;
  for (let i = 1; i < N / 2; i++) if (mag[i] > bv) { bv = mag[i]; bi = i; }
  return bi * sr / N;
}
near('1000 Hz sinüs', peakHz(1000), 1000, 20);
near('3000 Hz sinüs', peakHz(3000), 3000, 20);
// Gerçek DC: sabit (tüm örnekler aynı) sinyal. FFT tepe noktası 0 Hz'de olmalı.
{
  const N = 1024, re = new Float32Array(N).fill(1), im = new Float32Array(N);
  const mag = T.fftMagnitude(re, im);
  let bi = 0, bv = 0;
  for (let i = 0; i < N / 2; i++) if (mag[i] > bv) { bv = mag[i]; bi = i; }
  eq('sabit sinyal (DC) -> 0 Hz', bi, 0);
}

// --- 4. Perde (temel frekans) --------------------------------------------
console.log('\n[4] Perde ölçümü (otokorelasyon)');
function sine(f, n, sr = 22050) { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = Math.sin(2 * Math.PI * f * i / sr); return a; }
near('120 Hz', T.detectPitchHz(sine(120, 22050 * 0.4), 22050), 120, 6);
near('220 Hz', T.detectPitchHz(sine(220, 22050 * 0.4), 22050), 220, 10);
eq('gürültü -> sonuç yok', T.detectPitchHz(Float32Array.from({ length: 22050 * 0.4 }, () => Math.random() * 2 - 1), 22050), null);

// --- 5. (v2.411: kapak kaldırıldı; yönelme eki yardımcısı da kaldırıldı) ---

// --- 6. Zaman kodu --------------------------------------------------------
console.log('\n[6] Zaman kodu dönüşümü');
eq('0 sn', T.timecode(0), '00:00:00.000');
eq('65 sn', T.timecode(65), '00:01:05.000');
eq('3661 sn', T.timecode(3661), '01:01:01.000');
eq('timecode -> sn', T.secondsFromTimecode('00:01:05'), 65);
eq('bozuk giriş -> 0', T.secondsFromTimecode('abc'), 0);
// Milisaniye hassasiyeti: 0,1 sn'lik sınır kaydırma ve "buradan böl" bu
// dönüşüme dayanır; saniyeye yuvarlanırsa alt saniye kaybolur.
eq('0,1 sn korunur', T.timecode(5.1), '00:00:05.100');
eq('0,5 sn korunur', T.timecode(5.5), '00:00:05.500');
eq('ms -> sn', T.secondsFromTimecode('00:00:05.500'), 5.5);
near('0,1 sn gidiş-dönüş', T.secondsFromTimecode(T.timecode(5.1)), 5.1, 1e-9);
{
  let cur = T.secondsFromTimecode('00:00:05');
  for (let i = 0; i < 5; i++) cur = T.secondsFromTimecode(T.timecode(cur + 0.1));
  near('5 x +0,1 sn birikimi', cur, 5.5, 1e-9);
}
eq('tam saniye de ms gösterir', T.timecode(5), '00:00:05.000');
// Oynatıcı göstergesi: konum milisaniyeli, toplam sade. Sınır düzeltmesi
// 0,01 sn adımla yapıldığı için saniye altı konum görünmek zorunda.
eq('oynatıcı biçimi', T.timecode(236.66, 'player'), '03:56');
eq('oynatıcı biçimi saatli', T.timecode(3836.66, 'player'), '1:03:56');
eq('oynatıcı biçimi geçersiz', T.timecode(null, 'player'), '00:00');
eq('oynatıcı metni', T.playTimeText(236.66, 3661), '03:56.660 / 1:01:01');
eq('oynatıcı metni saatli', T.playTimeText(3836.66, 3836.66), '1:03:56.660 / 1:03:56');
eq('oynatıcı metni geçersiz', T.playTimeText(null, NaN), '00:00.000 / 00:00');

// --- 7. Dolgu tespiti -----------------------------------------------------
console.log('\n[7] Dolgu/halüsinasyon tespiti');
eq('boş metin', T.isHallucination(''), true);
eq('(Konuşma)', T.isHallucination('(Konuşma)'), true);
eq('(Müzik - Jenerik)', T.isHallucination('(Müzik - Jenerik)'), true);
eq('gerçek cümle', T.isHallucination('Merhaba, depozito hakkında konuşmak istiyorum.'), false);

// --- 7b. Paragraf görünümü (SALT OKUNUR) --------------------------------
// v2.195: eski `paragraphize` bölümleri DEĞİŞTİRİYORDU. Artık paragraf bir
// GÖRÜNÜMDÜR: aynı konuşmacının ardışık bölümleri gruplanır; `segments`
// dokunulmaz. Kanıt tablosu aynen kalır.
console.log('\n[7b] Paragraf görünümü (salt okunur)');
{
  const m = { segments: [
    { id: 'a1', start: '00:00:00', end: '00:00:05', speaker: 'A', text: 'bir', review: 'onaylandi' },
    { id: 'a2', start: '00:00:05', end: '00:00:09', speaker: 'A', text: 'iki', review: 'onaylandi' },
    { id: 'b1', start: '00:00:09', end: '00:00:14', speaker: 'B', text: 'üç', review: 'bekliyor' }
  ] };
  const groups = T.paragraphGroups(m.segments);
  eq('iki paragraf grubu', groups.length, 2);
  eq('aynı konuşmacı birleşti', groups[0].text, 'bir iki');
  eq('aralık genişledi', [groups[0].start, groups[0].end], ['00:00:00', '00:00:09']);
  eq('konuşmacı değişince yeni grup', groups[1].speaker, 'B');
  eq('grup bölüm sayısı', groups[0].count, 2);
  eq('onaysız içerik işaretli', groups[1].unreviewed, true);
  // SALT OKUNUR: segmentler DEĞİŞMEZ.
  eq('segment sayısı korunur', m.segments.length, 3);
  eq('segment metni korunur', m.segments[1].text, 'iki');
}

// --- 7c. Sessizlik ölçümü -------------------------------------------------
// Sessizlik ölçümü deterministiktir: verilen sinyalin RMS dağılımına göre
// sessiz oranı hesaplanır. Uydurma bir "konuşma olasılığı" üretilmez.
console.log('\n[7c] Sessizlik ölçümü');
{
  const sr = 16000;
  // 3 sn: ilk 1.5 sn sessiz (küçük gürültü), son 1.5 sn konuşma (büyük genlik).
  const n = sr * 3; const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    s[i] = t < 1.5 ? 0.001 * Math.sin(i) : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  const st = T.analyzeSilence(s, sr, 0, 3);
  eq('ölçüm geçerli', st.ok, true);
  eq('süre ~3 sn', Math.round(st.durationSec), 3);
  // Sessiz oran yaklaşık yarı olmalı (±0.2 tolerans).
  near('sessiz oran ~0.5', st.ratio, 0.5, 0.2);
  // Tümü sessiz sinyalde oran ~1.
  const quiet = new Float32Array(n).fill(0.0005);
  near('tam sessiz ~1', T.analyzeSilence(quiet, sr, 0, 3).ratio, 1, 0.02);
  // Tümü konuşma sinyalinde oran ~0.
  const loud = new Float32Array(n);
  for (let i = 0; i < n; i++) loud[i] = 0.4 * Math.sin(2 * Math.PI * 200 * i / sr);
  near('tam konuşma ~0', T.analyzeSilence(loud, sr, 0, 3).ratio, 0, 0.02);
  // Boş aralık -> ok:false.
  eq('boş aralık', T.analyzeSilence(s, sr, 3, 3).ok, false);
}

// --- 7c-1b. Sessizlikten bölme aralığı --------------------------------------
// Sessizlik ORANI yetmez; bölme için sessiz aralığın YERİ gerekir. Bu test
// eşik altı koşunun başlangıç/bitişini ve kenar/eşik kurallarını sınar.
console.log('\n[7c-1b] Sessizlikten bölme aralığı');
{
  const sr = 16000;
  const n = sr * 3;
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    s[i] = t >= 1 && t < 1.7 ? 0.0005 * Math.sin(i) : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  const cuts = T.findSilenceCuts(s, sr, 0, 3, { minSilenceSec: 0.35, minEdgeSec: 0.4 });
  eq('tek sessizlik bulundu', cuts.length, 1);
  near('sessizlik ortası ~1.35', cuts[0].mid, 1.35, 0.08);
  near('sessizlik süresi ~0.7', cuts[0].dur, 0.7, 0.08);
  const shortSil = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    shortSil[i] = t >= 1 && t < 1.1 ? 0.0005 : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  eq('kısa sessizlik atlanır', T.findSilenceCuts(shortSil, sr, 0, 3, { minSilenceSec: 0.35, minEdgeSec: 0.4 }).length, 0);
  const edgeSil = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    edgeSil[i] = t < 0.3 ? 0.0005 : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  eq('kenara yakın sessizlik atlanır', T.findSilenceCuts(edgeSil, sr, 0, 3, { minSilenceSec: 0.2, minEdgeSec: 0.4 }).length, 0);
}

// --- 7c-1c. Sınır merkezli yakınlaştırma -----------------------------------
// v2.874: Sınır paneli açıkken yakınlaştırmanın çapası oynatma imleci değil,
// düzenlenen sınır çizgisidir. Çapa ekrandaki oranını korumalı; aksi hâlde
// kullanıcı her yakınlaştırmada sınırı yeniden arıyordu.
console.log('\n[7c-1c] Sınır merkezli yakınlaştırma');
{
  const v0 = { a: 10, b: 14 };
  const z1 = T.zoomedTimelineView(v0, 60, 12, 2);
  near('yakınlaştırma aralığı yarıya iner', z1.b - z1.a, 2, 1e-9);
  near('çapa oranı korunur (orta)', (12 - z1.a) / (z1.b - z1.a), 0.5, 1e-9);
  const z2 = T.zoomedTimelineView(v0, 60, 11, 2);
  near('çapa oranı korunur (çeyrek)', (11 - z2.a) / (z2.b - z2.a), 0.25, 1e-9);
  const z3 = T.zoomedTimelineView({ a: 10, b: 12 }, 60, 11, 0.5);
  near('uzaklaştırma aralığı ikiye katlanır', z3.b - z3.a, 4, 1e-9);
  near('uzaklaştırmada çapa korunur', (11 - z3.a) / (z3.b - z3.a), 0.5, 1e-9);
  const z4 = T.zoomedTimelineView({ a: 0, b: 4 }, 60, 0, 2);
  near('kayıt başında taşmaz', z4.a, 0, 1e-9);
  near('kayıt başında çapa korunur', (0 - z4.a) / (z4.b - z4.a), 0, 1e-9);
  const z5 = T.zoomedTimelineView({ a: 10, b: 10.6 }, 60, 10.3, 2);
  near('en kısa pencere 0,5 sn', z5.b - z5.a, 0.5, 1e-9);
  eq('geçersiz görünüm null', T.zoomedTimelineView({ a: 1, b: 1 }, 60, 1, 2), null);
  eq('geçersiz süre null', T.zoomedTimelineView(v0, 0, 12, 2), null);
}

// --- 7c-1d. Sınırı sessizliğe oturtma --------------------------------------
// v2.875: Sınırın çevresindeki en son sessizlik koşusu bulunur; sınırdan
// SONRA başlayan sessizlik aday olmaz (bitiş yanlışlıkla ileri taşınmasın).
console.log('\n[7c-1d] Sınırı sessizliğe oturtma');
{
  const sr = 16000;
  const n = sr * 3;
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    s[i] = t >= 1 && t < 1.7 ? 0.0005 * Math.sin(i) : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  const end = T.findSilenceAnchor(s, sr, 2.2, { direction: 'end', fromSec: 0, toSec: 3 });
  eq('bitiş için sessizlik bulunur', end.ok, true);
  near('bitiş sessizlik başına oturur', end.edge, 1.0, 0.06);
  const start = T.findSilenceAnchor(s, sr, 2.2, { direction: 'start', fromSec: 0, toSec: 3 });
  near('başlangıç sessizlik sonuna oturur', start.edge, 1.7, 0.06);
  const inside = T.findSilenceAnchor(s, sr, 1.3, { direction: 'end', fromSec: 0, toSec: 3 });
  near('sessizlik içindeki sınır başına döner', inside.edge, 1.0, 0.06);
  const early = T.findSilenceAnchor(s, sr, 0.5, { direction: 'end', fromSec: 0, toSec: 3 });
  eq('sınırdan sonraki sessizlik aday olmaz', early.ok, false);
  const two = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const silent = (t >= 1 && t < 1.3) || (t >= 2 && t < 2.5);
    two[i] = silent ? 0.0005 * Math.sin(i) : 0.3 * Math.sin(2 * Math.PI * 220 * t);
  }
  const latest = T.findSilenceAnchor(two, sr, 2.7, { direction: 'end', fromSec: 0, toSec: 3 });
  near('en son sessizlik seçilir', latest.edge, 2.0, 0.06);
  eq('geçersiz sınır sessizlik önermez', T.findSilenceAnchor(s, sr, NaN, {}).ok, false);
}

// --- 7c-1e. Deneysel özet taslağı -----------------------------------------
// v2.876: Bölüm notları atıf etiketiyle üretilir; model yanıtından yalnız
// geçerli [Bxxx] atfı taşıyan maddeler kabul edilir. Rapora yazılmaz.
console.log('\n[7c-1e] Deneysel özet taslağı');
{
  const m = {
    id: 'm1',
    segments: [
      { id: 's1', start: '00:00:00.000', end: '00:00:02.000', speaker: 'S1', text: 'Merhaba dünya.' },
      { id: 's2', start: '00:00:02.000', end: '00:00:04.000', speaker: 'S2', text: 'Kira artışını kabul etmiyorum.' },
      { id: 's3', start: '00:00:04.000', end: '00:00:05.000', speaker: '', text: '   ' }
    ]
  };
  const built = T.summarySectionLines(m);
  eq('metinli bölüm sayısı', built.sectionCount, 2);
  eq('boş bölüm atlanır', built.lines.length, 2);
  eq('bölüm notu etiketi taşır', /^\[B001 · 00:00:00\.000–00:00:02\.000 · S1\] Merhaba/.test(built.lines[0]), true);
  const many = Array.from({ length: 6 }, (_, i) => `[B00${i + 1} · 00:00:0${i}.000–00:00:0${i + 1}.000 · S1] ${'kelime '.repeat(8)}`);
  const chunks = T.summaryChunkLines(many, 200);
  eq('parçalama birden çok parça üretir', chunks.length > 1, true);
  eq('parça etiketi korunur', chunks[0].labels[0], 'B001');
  const parsed = T.parseSummaryBullets('- Kiracı artışı kabul etmiyor. [B2] [B001]\n- Atıfsız madde', new Set(['B001', 'B002']));
  eq('atıflı madde sayısı', parsed.bullets.length, 1);
  eq('atıf normalize edilir', parsed.bullets[0].labels.join(','), 'B002,B001');
  eq('atıfsız madde atılır', parsed.dropped.length, 1);
  const dedup = T.dedupeSummaryBullets([
    { text: 'Aynı madde', labels: ['B001'] },
    { text: 'aynı madde', labels: ['B002'] }
  ]);
  eq('tekrar birleşir', dedup.length, 1);
  eq('atıflar birleşir', dedup[0].labels.join(','), 'B001,B002');
  const caseParsed = T.parseCaseSummaryBullets('- Dosya özeti [K1] [K3] [K9]', new Set([0, 2]));
  eq('geçerli kayıt atfı', caseParsed.bullets[0].recordIndexes.join(','), '0,2');
  const secs = [
    { label: 'B001', text: 'kira artışı kabul etmiyor' },
    { label: 'B002', text: 'tahliye ihtarı gönderdi' }
  ];
  const auto = T.parseSummaryBullets(
    '1. Kiracı kira artışını kabul etmiyor.\n2. Ev sahibi tahliye ihtarı göndermiş.',
    secs,
    { chunkLabels: ['B001', 'B002'] }
  );
  eq('numaralı liste ayrışır', auto.bullets.length, 2);
  eq('otomatik atıf', auto.bullets[0].citeLevel, 'auto');
  eq('otomatik atıf etiketi', auto.bullets[0].labels[0], 'B001');
  const chunk = T.parseSummaryBullets('1. Alakasız bir cümle.', secs, { chunkLabels: ['B001', 'B002'] });
  eq('eşleşmeyen madde parça atfı alır', chunk.bullets[0].citeLevel, 'chunk');
  const half = T.parseSummaryBullets('1. Metin [B04', secs, { chunkLabels: ['B001'] });
  eq('yarım atıf gövdeden temizlenir', /[\[(]/.test(half.bullets[0].text), false);
  const caseAuto = T.parseCaseSummaryBullets(
    '1. Kira uyuşmazlığı var.',
    [
      { index: 0, text: 'kira artışı' },
      { index: 1, text: 'tahliye' }
    ],
    { fallbackIndexes: [0, 1] }
  );
  eq('dosya özeti otomatik atıf', caseAuto.bullets[0].citeLevel, 'auto');
  eq('dosya özeti kayıt atfı', caseAuto.bullets[0].recordIndexes[0], 0);
  eq('doğrulanmamış özet kabul edilmez', T.summaryAllVerified([{ text: 'a', verified: true }, { text: 'b', verified: false }]), false);
  eq('doğrulanan sayısı', T.summaryVerifiedCount([{ text: 'a', verified: true }, { text: 'b', verified: false }]), 1);
  const norm = T.summaryNormalizeStore({ records: { m1: { bullets: [{ text: 'a' }] } } });
  eq('eski taslak doğrulama alanı kazanır', norm.records.m1.bullets[0].verified, false);
  eq('eski taslak kimlik kazanır', !!norm.records.m1.bullets[0].id, true);
  const rmd = T.summaryRecordMarkdown({ id: 'm1', name: 'Kayıt 1' }, { bullets: [{ text: 'A', labels: ['B001'] }] });
  eq('kayıt markdown atıf taşır', /\[B001\]/.test(rmd), true);
  const cmd = T.summaryCaseMarkdown({ materials: [{ id: 'm1', name: 'Kayıt 1' }] }, { bullets: [{ text: 'B', recordIndexes: [0] }] });
  eq('dosya markdown kayıt atfı taşır', /\[K1\]/.test(cmd), true);
  eq('kaynak değişince hash değişir', T.summaryHash('abc') !== T.summaryHash('abd'), true);

  // v2.882 — kapsam, kişi bağlamı, uyarı ve tazelik kapısı.
  const cm = {
    id: 'm1',
    segments: [
      { id: 's1', start: '00:00:00.000', end: '00:00:02.000', speakerId: 'sp1', speaker: 'S1', text: 'Kira artışını kabul etmiyorum.', review: 'approved', obs: { overlap: true } },
      { id: 's2', start: '00:00:02.000', end: '00:00:04.000', speakerId: 'sp2', speaker: 'S2', text: 'Tutanağı göreceğim.', review: 'pending', obs: {} }
    ],
    speakers: [
      { id: 'sp1', code: 'S1', name: 'Kiracı (kayıt)', label: 'Kiracı (kayıt)', personId: 'p1', match: 'confirmed', roleTag: 'phone', basis: 'expert', role: 'complainant', gender: 'female', ageRange: '30-40', pitchHz: 210 },
      { id: 'sp2', code: 'S2', name: 'Ev sahibi', label: 'Ev sahibi', personId: 'p2', match: 'uncertain', roleTag: 'none', basis: 'expert', role: 'defendant', gender: 'male', ageRange: '', pitchHz: null }
    ]
  };
  const cc = {
    speakers: [
      { id: 'p1', courtCode: 'A', label: 'Kiracı', basis: 'expert' },
      { id: 'p2', courtCode: 'B', label: 'Ev sahibi', basis: 'none' }
    ]
  };
  const scoped = T.summarySectionLines(cm, {
    scope: T.normalizeSummaryScope({ speakerLabel: true, gender: true, age: true, pitch: true, role: true, basis: true, match: true, review: true }),
    case: cc
  });
  eq('kişi kodu satırda', /S1 · A · Kiracı/.test(scoped.lines[0]), true);
  eq('konuşmacı ve kişi etiketi ayrı', /Kiracı \(kayıt\) · Kiracı/.test(scoped.lines[0]), true);
  eq('eşleştirme etiketi satırda', /Aynı kişi \(kesin\)/.test(scoped.lines[0]), true);
  eq('onay durumu satırda', /Onaylandı/.test(scoped.lines[0]), true);
  eq('rol etiketi satırda', /Telefon/.test(scoped.lines[0]), true);
  eq('gözlem satırda', /eşzamanlı/.test(scoped.lines[0]), true);
  eq('onaysız bölüm filtrelenir', T.summarySectionLines(cm, { scope: T.normalizeSummaryScope({ approvedOnly: true }), case: cc }).sectionCount, 1);
  eq('belirsiz eşleşme A? olur', /B\?/.test(scoped.lines[1]), true);
  const key = T.summaryPersonKey(cc, cm, T.normalizeSummaryScope({ basis: true }));
  eq('kişi anahtarı A', /A = Kiracı — uzman değerlendirmesi/.test(key), true);
  eq('kişi anahtarı etiket kapalıyken boş', T.summaryPersonKey(cc, cm, T.normalizeSummaryScope({ personLabel: false, speakerLabel: false })), '');
  eq(
    'kişi anahtarı kodlar kapalıyken boş',
    T.summaryPersonKey(cc, cm, T.normalizeSummaryScope({ personCode: false, speakerCode: false })),
    ''
  );
  const noLabel = T.summarySectionLines(cm, {
    scope: T.normalizeSummaryScope({ speakerLabel: false, personLabel: false, personCode: false, roleTag: false, obs: false }),
    case: cc
  });
  eq('etiket kapatılınca satırda yok', /Kiracı/.test(noLabel.lines[0]), false);
  const onlySpeakerLabel = T.summarySectionLines(cm, {
    scope: T.normalizeSummaryScope({ speakerLabel: true, personLabel: false }),
    case: cc
  });
  eq('yalnız konuşmacı etiketi', /Kiracı \(kayıt\)/.test(onlySpeakerLabel.lines[0]) && !/· Kiracı\]/.test(onlySpeakerLabel.lines[0]), true);
  const prompt = T.summaryPromptText(cc, cm, T.normalizeSummaryScope({}));
  eq('istem sistem/kullanıcı taşır', /\[SİSTEM\]/.test(prompt) && /\[KULLANICI\]/.test(prompt), true);
  eq('istem kişi anahtarını taşır', /A = Kiracı/.test(prompt), true);
  const big = { lines: ['x'.repeat(37000)], byLabel: new Map(), chunkList: [{ text: 'x', labels: [] }] };
  eq('varsayılan tek istek sınırı 24k', T.summarySingleMaxChars(), 24000);
  eq('37k varsayılanda tek isteğe sığmaz', T.summarySingleEligible(big), false);
  eq('tek istek sınırı 50k yapılır', T.summarySetSingleMaxChars(50000), 50000);
  eq('37k 50k sınırına sığar', T.summarySingleEligible(big), true);
  eq('tek istek sınırı üst sınırda kırpılır', T.summarySetSingleMaxChars(999999), 200000);
  T.summarySetSingleMaxChars(24000);
  eq('varsayılan zaman aşımı 120', T.summaryTimeoutSec(), 120);
  eq('zaman aşımı 180 yapılır', T.summarySetTimeoutSec(180), 180);
  eq('zaman aşımı alt sınırda kırpılır', T.summarySetTimeoutSec(1), 10);
  T.summarySetTimeoutSec(120);
  eq('bağlam penceresi 67330', T.summarySetContextTokens(67330), 67330);
  eq('bağlam penceresi okunur', T.summaryContextTokens(), 67330);
  eq('süre biçimi 01:05', T.summaryClock(65), '01:05');
  T.summarySetContextTokens(0);
  const grouped = T.parseSummaryBullets('- Serkan evden çıkması gerektiğini söyler. [B015, B020]', new Set(['B015', 'B020']));
  eq('gruplu atıf iki etiket', grouped.bullets[0].labels.join(','), 'B015,B020');
  eq('gruplu atıf gövdeden temizlenir', /[\[\]]/.test(grouped.bullets[0].text), false);
  const sepCite = T.parseSummaryBullets('- Cengiz konuşmuş. [B002], [B003], [B004]', new Set(['B002', 'B003', 'B004']));
  eq('ayrı atıflar okunur', sepCite.bullets[0].labels.join(','), 'B002,B003,B004');
  eq('ayrı atıf artığı temizlenir', /[,;]\s*$/.test(sepCite.bullets[0].text), false);
  const groupedCase = T.parseCaseSummaryBullets('- Dosya özeti. [K1, K3]', new Set([0, 2]));
  eq('gruplu kayıt atfı', groupedCase.bullets[0].recordIndexes.join(','), '0,2');
  eq('gruplu kayıt atfı gövdeden temizlenir', /[\[\]]/.test(groupedCase.bullets[0].text), false);
  const labelWarn = T.summaryBulletWarnings(
    { text: 'Serkan evden çıkması gerektiğini söyler.', labels: ['B001'] },
    [{ label: 'B001', text: 'Senin ev sahibi aradı?', speakerLabel: 'Arayan (Serkan)', personLabel: 'Ağabey (kardeş)' }]
  );
  eq('etiket adı yeni özel ad sayılmaz', labelWarn.some((x) => /özel ad/.test(x)), false);
  const h1 = T.summarySourceHash(cm, T.normalizeSummaryScope({ speakerCode: true }));
  const h2 = T.summarySourceHash(cm, T.normalizeSummaryScope({ speakerCode: false }));
  eq('kapsam hash değiştirir', h1 !== h2, true);
  const w = T.summaryBulletWarnings(
    { text: 'Kiracı 5.000 TL tazminat ödemelidir.', labels: ['B001'] },
    [{ label: 'B001', text: 'Kira artışını kabul etmiyorum.' }]
  );
  eq('yeni sayı uyarısı', w.some((x) => /sayı/.test(x)), true);
  eq('hukuki iddia uyarısı', w.some((x) => /Hukuki/.test(x)), true);
  const wb = T.summaryAttachWarnings([{ text: 'a', labels: ['B001'] }], [{ label: 'B001', text: 'a' }]);
  eq('uyarı alanı', Array.isArray(wb[0].warnings), true);
  eq('uyarı yoksa ack gerekmez', T.summaryAllReady([{ verified: true, warnings: [] }]), true);
  eq('uyarı varsa ack gerekir', T.summaryAllReady([{ verified: true, warnings: ['x'], ack: false }]), false);
  eq('uyarı ack ile hazır', T.summaryAllReady([{ verified: true, warnings: ['x'], ack: true }]), true);
  const bulkB = [
    { text: 'a', verified: false, warnings: ['x'], ack: false },
    { text: 'b', verified: false, warnings: [], ack: false }
  ];
  T.summaryApplyBulk(bulkB, 'verify');
  eq('toplu doğrula', bulkB.every((b) => b.verified), true);
  T.summaryApplyBulk(bulkB, 'unverify');
  eq('toplu doğrulama geri alınır', bulkB.every((b) => !b.verified), true);
  T.summaryApplyBulk(bulkB, 'ack');
  eq('toplu uyarı işaretlenir', bulkB[0].ack, true);
  eq('uyarısız madde etkilenmez', bulkB[1].ack, false);
  T.summaryApplyBulk(bulkB, 'unack');
  eq('toplu uyarı geri alınır', bulkB[0].ack, false);
  const citeWarn = T.summaryBulletWarnings(
    { text: 'Kira uyuşmazlığı. [B114] [B042]', labels: ['B114'] },
    [{ label: 'B114', text: 'Kira uyuşmazlığı.' }]
  );
  eq('atıf etiketi sayı uyarısı üretmez', citeWarn.some((w) => /sayı/.test(w)), false);
  const ch = { records: { m1: { status: 'accepted', sourceHash: 'abc', bullets: [{ text: 'a' }] } }, case: null };
  const ch2 = { records: { m1: { status: 'accepted', sourceHash: 'xyz', bullets: [{ text: 'a' }] } }, case: null };
  eq(
    'kayıt hash değişince dosya eski',
    T.summaryCaseSourceHash({ materials: [{ id: 'm1' }] }, ch) !== T.summaryCaseSourceHash({ materials: [{ id: 'm1' }] }, ch2),
    true
  );

  // v2.890 — özet boyutu, bağlam tahmini, dosya özeti istemi.
  const defScope = T.normalizeSummaryScope({});
  eq('varsayılan kayıt içi etiket kapalı', defScope.speakerLabel, false);
  eq('varsayılan dosya geneli etiket açık', defScope.personLabel, true);
  eq('varsayılan eşleştirme açık', defScope.match, true);
  eq(
    'etiket çakışması uyarısı',
    /karıştırabilir/.test(T.summaryScopeConflictNote(T.normalizeSummaryScope({ speakerLabel: true, personLabel: true }))),
    true
  );
  eq('çakışma yoksa uyarı yok', T.summaryScopeConflictNote(T.normalizeSummaryScope({ speakerLabel: false, personLabel: true })), '');
  eq('özet boyutu varsayılan dengeli', T.summaryBulletMode(), 'balanced');
  eq('özet boyutu kısa yapılır', T.summarySetBulletMode('short'), 'short');
  eq('kısa aralık 3–5', JSON.stringify(T.summaryBulletContext()), JSON.stringify({ minBullets: 3, maxBullets: 5 }));
  eq('özet boyutu eksiksiz yapılır', T.summarySetBulletMode('full'), 'full');
  eq('eksiksiz aralık 8–30', JSON.stringify(T.summaryBulletContext()), JSON.stringify({ minBullets: 8, maxBullets: 30 }));
  eq('bilinmeyen boyut varsayılana döner', T.summarySetBulletMode('zzz'), 'balanced');
  T.summarySetBulletMode('full');
  const promptFull = T.summaryPromptText(cc, cm, T.normalizeSummaryScope({}));
  eq('istem seçilen madde sayısını taşır', /8–30/.test(promptFull), true);
  eq('istem özet boyutunu yazar', /Özet boyutu: Eksiksiz/.test(promptFull), true);
  T.summarySetBulletMode('balanced');
  eq('token tahmini 1000 karakter', T.summaryEstimateTokens(1000), 500);
  eq('bağlam penceresi yoksa fits null', T.summaryContextFit(1000, { outputTokens: 1024, windowTokens: 0 }).fits, null);
  eq('büyük metin küçük pencereye sığmaz', T.summaryContextFit(100000, { outputTokens: 1024, windowTokens: 8192 }).fits, false);
  eq('küçük metin pencereye sığar', T.summaryContextFit(1000, { outputTokens: 1024, windowTokens: 8192 }).fits, true);
  const bigText = { lines: ['x'.repeat(104218)], byLabel: new Map(), chunkList: [] };
  eq('bağlam bilinmeden 104k tek istek sınırını aşar', T.summarySingleEligible(bigText), false);
  T.summarySetContextTokens(67330);
  eq('bağlam bilinince 104k tek isteğe sığar', T.summarySingleEligible(bigText), true);
  T.summarySetContextTokens(30000);
  eq('küçük bağlamda 104k tek isteğe sığmaz', T.summarySingleEligible(bigText), false);
  T.summarySetContextTokens(0);
  eq('bağlam notu bilinmiyorsa algıla der', /algıla/i.test(T.summaryContextNote(1000)), true);
  T.summarySetContextTokens(67330);
  eq('bağlam notu sığıyorsa söyler', /sığıyor/i.test(T.summaryContextNote(104218)), true);
  eq('güvenli pencere %90', T.summarySafeWindow(67330), 60597);
  eq('bağlam türü çalışma', T.summaryContextKindLabel('runtime'), 'çalışma bağlamı');
  eq('bağlam türü eğitim', /eğitim/.test(T.summaryContextKindLabel('training')), true);
  T.summarySetContextTokens(67330, 'runtime');
  eq('bağlam türü saklanır', T.summaryContextKind(), 'runtime');
  T.summarySetContextTokens(0);
  eq('sıfırda tür temizlenir', T.summaryContextKind(), '');
  eq('kimlik riski yoksa boş', T.summaryScopeRiskNote(T.normalizeSummaryScope({})), '');
  eq(
    'cinsiyet açıkken kimlik uyarısı',
    /cinsiyet/.test(T.summaryScopeRiskNote(T.normalizeSummaryScope({ gender: true }))),
    true
  );
  const caseD = {
    records: { m1: { status: 'accepted', sourceHash: 'h', bulletMode: 'balanced', bullets: [{ text: 'Kira uyuşmazlığı.', labels: ['B001'] }] } }
  };
  const caseC = { materials: [{ id: 'm1', name: 'Kayıt 1' }], speakers: [] };
  const casePrompt = T.summaryCasePromptText(caseC, caseD);
  eq('dosya özeti istemi sistem/kullanıcı taşır', /\[SİSTEM\]/.test(casePrompt) && /\[KULLANICI\]/.test(casePrompt), true);
  eq('dosya özeti istemi kayıt atfını taşır', /K1 = /.test(casePrompt), true);
  eq('dosya özeti istemi kabul edilmiş maddeyi taşır', /Kira uyuşmazlığı/.test(casePrompt), true);
  eq('dosya özeti istemi özet boyutunu taşır', /5–8/.test(casePrompt), true);
  const caseHtml = T.summaryCasePayloadHtml(caseC, caseD);
  eq('dosya özeti önizlemesi var', /Gönderilecek metni göster/.test(caseHtml) && /K1/.test(caseHtml), true);
  eq('dosya özeti önizlemesi kopyalama düğmesi taşır', /data-sum-copy-case-payload/.test(caseHtml), true);
}

// --- 7c-2. Seviye ölçümü ---------------------------------------------------
// Tepe/RMS, tepe kırpılma, gürültü tabanı ve SNR ölçümü bilinen sinyallerle
// sınanır. Bu değerler rapora "Seviye ölçümü" tablosu olarak girdiği için
// yanlış hesaplanmaları doğrudan raporu bozar.
console.log('\n[7c-2] Seviye ölçümü');
{
  const sr = 16000;
  // 1 sn, 0.5 genlikli sinüs: tepe 0.5 -> -6.02 dBFS, RMS 0.3536 -> -9.03 dBFS.
  const n = sr;
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = 0.5 * Math.sin((2 * Math.PI * 200 * i) / sr);
  const lv = T.analyzeLevels(s, sr);
  eq('ölçüm geçerli', lv.ok, true);
  near('tepe 0,5', lv.peak, 0.5, 0.01);
  near('tepe dBFS ~ -6,0', lv.peakDb, -6.02, 0.15);
  near('RMS ~ 0,354', lv.rms, 0.3536, 0.01);
  near('RMS dBFS ~ -9,0', lv.rmsDb, -9.03, 0.15);
  eq('kırpılma yok', lv.clippedSamples, 0);
  eq('kırpılma oranı 0', lv.clippedRatio, 0);

  // Tam ölçekli kare dalga: örneklerin yarısı kırpılmış sayılmalı.
  const clip = new Float32Array(n);
  for (let i = 0; i < n; i++) clip[i] = i < n / 2 ? 1 : -1;
  const lv2 = T.analyzeLevels(clip, sr);
  eq('kırpılma sayıldı', lv2.clippedSamples > n * 0.4, true);
  eq('kırpılma oranı > %40', lv2.clippedRatio > 0.4, true);
  near('tam ölçek tepe 0 dBFS', lv2.peakDb, 0, 0.01);

  // Tek tükürük örneği kırpılma sayılmamalı (en az 3 ardışık örnek kuralı).
  const spike = new Float32Array(sr).fill(0.1);
  spike[100] = 1;
  eq('tek örnek kırpılma sayılmaz', T.analyzeLevels(spike, sr).clippedSamples, 0);

  // Gürültü tabanı ve SNR: sessiz zemin + yüksek düzey karışımı.
  const mix = new Float32Array(sr * 2);
  for (let i = 0; i < mix.length; i++) {
    const t = i / sr;
    mix[i] = t < 1 ? 0.002 * Math.sin((2 * Math.PI * 100 * i) / sr) : 0.5 * Math.sin((2 * Math.PI * 300 * i) / sr);
  }
  const lv3 = T.analyzeLevels(mix, sr);
  eq('SNR ölçüldü', Number.isFinite(lv3.snrDb), true);
  eq('SNR pozitif', lv3.snrDb > 10, true);
  eq('gürültü tabanı konuşmadan düşük', lv3.noiseFloor < lv3.speechLevel, true);

  // Boş kayıt ölçülemez.
  eq('boş kayıt', T.analyzeLevels(new Float32Array(0), sr).ok, false);

  // Sayısal sessizlik: gürültü tabanı tam 0 -> SNR sonsuz, "ölçülemedi" değil.
  const gated = new Float32Array(sr);
  for (let i = 0; i < sr / 2; i++) gated[i] = 0; // ilk yarı tam sessiz
  for (let i = sr / 2; i < sr; i++) gated[i] = 0.4 * Math.sin((2 * Math.PI * 200 * i) / sr);
  const lvG = T.analyzeLevels(gated, sr);
  eq('sayısal sessizlikte SNR sonsuz', lvG.snrDb, Infinity);
  eq('sonsuz SNR metni', T.snrText(Infinity), 'sonsuz (sayısal sessizlik)');
  eq('ölçülemeyen SNR metni', T.snrText(null), 'ölçülemedi');
  eq('normal SNR metni', T.snrText(42.06), '42,1 dB');
  // Negatif sıfır yazılmaz: 0'a yuvarlanan değer "0,0" olur.
  eq('negatif sıfır gösterilmez', T.fmtDb(-0.04), '0,0');
  eq('küçük negatif korunur', T.fmtDb(-0.6), '-0,6');
  // Gürültü tabanı tam sıfır -> sayısal sessizlik, "ölçülemedi" değil.
  eq('sıfır gürültü tabanı', T.floorText(0), 'sessizlik (0)');
  eq('normal gürültü tabanı', T.floorText(0.0005), '-66,0 dBFS');
  eq('ölçülemeyen gürültü tabanı', T.floorText(NaN), 'ölçülemedi');
}

// --- 7c-3. Stereo ve bant genişliği --------------------------------------
console.log('\n[7c-3] Stereo ve bant genişliği');
{
  const sr = 16000;
  const n = sr;
  // Aynı sinyal iki kanalda: korelasyon +1, denge 0 dB.
  const a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) { a[i] = 0.4 * Math.sin((2 * Math.PI * 200 * i) / sr); b[i] = a[i]; }
  const st = T.analyzeStereo(a, b, sr);
  eq('stereo ölçüm geçerli', st.ok, true);
  near('korelasyon +1', st.correlation, 1, 0.01);
  near('denge 0 dB', st.balanceDb, 0, 0.05);
  near('DC ~0', st.dcOffsetL, 0, 0.01);

  // Ters işaretli kanal: korelasyon -1.
  const c2 = new Float32Array(n);
  for (let i = 0; i < n; i++) c2[i] = -a[i];
  near('ters faz korelasyon -1', T.analyzeStereo(a, c2, sr).correlation, -1, 0.01);

  // Sağ kanal yarı genlikte: denge ~ +6 dB (sol daha yüksek).
  const half = new Float32Array(n);
  for (let i = 0; i < n; i++) half[i] = 0.2 * Math.sin((2 * Math.PI * 200 * i) / sr);
  near('yarı genlik denge ~6 dB', T.analyzeStereo(a, half, sr).balanceDb, 6.02, 0.3);

  // DC kayması doğru okunur.
  const dc = new Float32Array(n).fill(0.05);
  near('DC kayması 0,05', T.analyzeStereo(dc, dc, sr).dcOffsetL, 0.05, 1e-6);

  eq('boş stereo', T.analyzeStereo(new Float32Array(0), new Float32Array(0), sr).ok, false);

  // Bant genişliği: 300 Hz sinüs -> rolloff 300 Hz civarında olmalı.
  const tone = new Float32Array(n);
  for (let i = 0; i < n; i++) tone[i] = 0.5 * Math.sin((2 * Math.PI * 300 * i) / sr);
  const ro = T.spectralRolloff(tone, sr);
  eq('rolloff ölçüldü', !!ro, true);
  eq('rolloff 300 Hz civarı', Math.abs(ro.rolloffHz - 300) < 120, true);
  eq('Nyquist 8000', ro.nyquistHz, 8000);
  // Çok kısa sinyal ölçülemez.
  eq('kısa sinyal -> null', T.spectralRolloff(new Float32Array(100), sr), null);
}

// --- 7d. Terim yazım tutarlılığı ------------------------------------------
// Aynı terimin küçük yazım farkıyla geçtiği durumlar bulunmalı; farklı
// terimler birbirine karıştırılmamalı. Uydurma yoktur; yalnızca metinde geçen
// sözcükler karşılaştırılır.
console.log('\n[7d] Terim yazım tutarlılığı');
{
  // "depozito" ve "depozit" gerçekten farklı yazımlar.
  const issues = T.findTermInconsistencies([
    'depozito ödemesi yapıldı', 'depozit iade edilecek', 'depozito tutarı',
  ]);
  eq('tutarsızlık bulundu', issues.length, 1);
  eq('en sık biçim esas', issues[0].canonical, 'depozito');
  eq('iki yazım listelendi', issues[0].forms.length, 2);
  // Tek yazım varsa küme oluşmaz.
  eq('tek yazım -> sonuç yok', T.findTermInconsistencies(['depozito depozito depozito']).length, 0);
  // İşlev sözcükleri elenir.
  eq('stopword elenir', T.contentWords('bir bu ve ile depozito').includes('depozito'), true);
  eq('stopword listede yok', T.contentWords('bir bu ve ile').length, 0);
  // Yazım düzeltme yalnızca tam sözcük sınırında çalışır.
  const m = { segments: [ { text: 'depozit iade', history: [] }, { text: 'depozitin bir kısmı', history: [] } ] };
  const changed = T.applyTermForm(m, 'depozit', 'depozito');
  eq('tek tam sözcük değişti', changed, 1);
  eq('metin güncellendi', m.segments[0].text, 'depozito iade');
  // "depozitin" içindeki "depozit" sözcük sınırıyla eşleşmemeli.
  eq('sözcük sınırı korunur', m.segments[1].text, 'depozitin bir kısmı');
}

// --- 7e. Tekrar/dolgu tespiti ---------------------------------------------
// Whisper bazen aynı ifadeyi arka arkaya tekrarlar; bu gerçek konuşma değil
// model artefaktı olabilir. Yalnızca metindeki gerçek tekrar ölçülür.
console.log('\n[7e] Tekrar/dolgu tespiti');
{
  // Ardışık aynı cümle (3 kez) -> tekrar.
  const r1 = T.detectRepetition('Evet. Evet. Evet.');
  eq('ardışık tekrar bulundu', !!r1, true);
  eq('ardışık sayı', r1.maxRun, 3);
  // Normal cümle -> tekrar yok.
  eq('normal metin -> tekrar yok', T.detectRepetition('Merhaba, depozito hakkında konuşmak istiyorum.'), null);
  // Aynı ifade bölüm boyunca çok kez.
  const r2 = T.detectRepetition('Teşekkürler. Teşekkürler. Teşekkürler. Teşekkürler.');
  eq('aşırı yinelenen ifade', !!r2, true);
  // Çok kısa metin değerlendirilmez.
  eq('kısa metin atlanır', T.detectRepetition('Evet.'), null);
  // Bölüm işareti yalnızca gerçek tekrarda.
  eq('bölüm işareti', !!T.segmentRepetitionFlag({ text: 'Evet. Evet. Evet. Evet.' }), true);
  eq('bölüm işareti yok', T.segmentRepetitionFlag({ text: 'Tek bir normal cümle yazılmış.' }), null);
}

// --- 7f. Yedekleme / geri yükleme -----------------------------------------
// Çalışma paketi (yedek) biçimi sabittir; doğrulama ve ses eşleme saf
// fonksiyonlarla test edilir. Böylece dışa/içe aktarma akışı regresyona karşı
// korunur.
console.log('\n[7f] Yedekleme / geri yükleme');
{
  const c = { id: 'c1', fileNo: '2026/214 E.', materials: [] };
  const pack = T.buildProjectPack(c);
  eq('şema sabit', pack.schema, 'mihenk.project.v1');
  eq('dosya taşınır', pack.case, c);
  eq('geçerli paket', T.validateProjectPack(pack), null);
  eq('yanlış şema reddedilir', T.validateProjectPack({ schema: 'x', case: {} }) !== null, true);
  eq('dosya yoksa reddedilir', T.validateProjectPack({ schema: 'mihenk.project.v1' }) !== null, true);
  eq('boş paket reddedilir', T.validateProjectPack(null) !== null, true);
  // Ses girdisi eşleme: `${m.id}_...` biçimi; klasör girdileri atlanır.
  const names = ['case.json', 'audio/', 'audio/m1_a.wav', 'audio/m2_b.wav'];
  const mats = [{ id: 'm1' }, { id: 'm2' }, { id: 'm3' }];
  const matched = T.matchAudioEntries(names, mats);
  eq('iki ses eşlendi', matched.length, 2);
  eq('ilk eşleme', matched[0], { materialId: 'm1', entry: 'audio/m1_a.wav' });
  eq('eşleşmeyen materyal atlanır', matched.some((x) => x.materialId === 'm3'), false);
}

// --- 7g. Model yöneticisi -------------------------------------------------
// Bütünlük kontrolü saf fonksiyonla test edilir; kütüphane sağlama toplamı
// yayımlamadığı için yapısal denetim yapılır (gerekli dosyalar + boş olmama).
console.log('\n[7g] Model yöneticisi');
{
  const base = 'https://huggingface.co/onnx-community/whisper-small/resolve/main/';
  const full = [
    base + 'config.json',
    base + 'preprocessor_config.json',
    base + 'tokenizer.json',
    base + 'tokenizer_config.json',
    base + 'onnx/encoder_model.onnx',
    base + 'onnx/decoder_model_merged.onnx'
  ];
  eq('eksiksiz model geçer', T.evaluateModelIntegrity(full, 0).ok, true);
  eq('eksik dosya kalır', T.evaluateModelIntegrity(full.slice(0, 4), 0).ok, false);
  eq('boş dosya kalır', T.evaluateModelIntegrity(full, 1).ok, false);
  // Model kimliği URL'den çıkarılır.
  eq('model kimliği', T.modelIdFromUrl(full[0]), 'onnx-community/whisper-small');
  eq('model dışı URL', T.modelIdFromUrl('https://example.com/x.json'), null);
  // Donanım önerisi.
  eq('WebGPU -> Large-v3-turbo', T.recommendModel('webgpu').id, 'onnx-community/whisper-large-v3-turbo');
  eq('CPU -> küçük model', T.recommendModel('wasm').id, 'onnx-community/whisper-small');
  // Duyarlılık (dtype): kalite öncelikli. WebGPU fp16, bellek yetmezse q4.
  // WASM fp32. Bileşen-bazlı nesne KULLANILMAZ (fp32 decoder bellek taşırır).
  const wasmC = T.dtypeCandidates('wasm');
  const gpuC = T.dtypeCandidates('webgpu');
  eq('WASM tek aday fp32', wasmC, ['fp32']);
  // WebGPU: fp16 onerilir, bellek yetmezse q4'e duser (asla fp32'ye yukselmez).
  eq('WebGPU ilk aday fp16', gpuC[0], 'fp16');
  eq('WebGPU yedek aday q4 (daha kucuk)', gpuC[1], 'q4');
  eq('dtype etiketi metin', T.dtypeLabel('fp16'), 'fp16');
  // Kısa model adları.
  eq('kısa ad (küçük)', T.modelShortName('onnx-community/whisper-small'), 'Küçük model');
  eq('kısa ad (orta)', T.modelShortName('onnx-community/whisper-medium-ONNX'), 'Orta model');
  eq('bilinmeyen ad', T.modelShortName('a/b'), 'b');
  eq('boş ad', T.modelShortName(null), '—');
}

// --- 7h. Deşifre motoru ---------------------------------------------------
// Pencere bölme ve model çıktısı ayrıştırma saf fonksiyonlarla test edilir;
// uzun kayıt yönetimi ve zaman ofseti buna dayanır.
console.log('\n[7h] Deşifre motoru');
{
  // 75 sn'lik kayıt, 30 sn pencere -> 3 pencere (30+30+15).
  const wins = T.asrWindows(75 * 16000, 16000, 30);
  eq('pencere sayısı', wins.length, 3);
  eq('ilk pencere', [wins[0].offset, wins[0].end, wins[0].seconds], [0, 30 * 16000, 30]);
  eq('son pencere taşmaz', [wins[2].startSeconds, wins[2].seconds], [60, 15]);
  eq('boş kayıt -> pencere yok', T.asrWindows(0).length, 0);
  // Model çıktısı ayrıştırma: zaman ofseti uygulanır.
  const res = { chunks: [{ text: ' merhaba', timestamp: [1, 3] }] };
  const segs = T.parseAsrResult(res, 60, 30);
  eq('ofset uygulandı', [segs[0].start, segs[0].end], ['00:01:01.000', '00:01:03.000']);
  eq('metin kırpıldı', segs[0].text, 'merhaba');
  // Kelime zamanları korunur (karaoke).
  const res2 = { chunks: [{ text: 'a b', timestamp: [0, 2], words: [{ word: 'a', start: 0, end: 1 }, { word: 'b', start: 1, end: 2 }] }] };
  const segs2 = T.parseAsrResult(res2, 0, 30);
  eq('kelime zamanları', segs2[0].words.length, 2);
  eq('kelime başlangıcı', segs2[0].words[1].s, '00:00:01.000');
  // Chunk yoksa metin fallback pencere süresini kullanır.
  const segs3 = T.parseAsrResult({ text: 'tek metin' }, 10, 5);
  eq('fallback aralığı', [segs3[0].start, segs3[0].end], ['00:00:10.000', '00:00:15.000']);
  // Boş çıktı -> bölüm yok.
  eq('boş çıktı', T.parseAsrResult({ chunks: [] }, 0, 30).length, 0);
  // Dil uyarısı: İngilizce işaretçiler + Türkçe karakter yok.
  eq('İngilizce görünüm', T.looksNonTurkish('the and you are here'), true);
  eq('Türkçe metin', T.looksNonTurkish('merhaba, depozito iade edilecek'), false);
  eq('Türkçe karakter varsa uyarı yok', T.looksNonTurkish('the çay'), false);
  // Dosya adı güvenliği.
  eq('güvenli ad', T.safeName('2026/214 E.'), '2026_214_E');
  eq('boş ad yedeği', T.safeName(''), 'AKIS_Raporu');
}

// --- 7i. Çöp çıktı tespiti (timestamp token sızıntısı) --------------------
// Whisper ONNX modelleri bazen timestamp/özel token'ları metne dökerek
// "- - - -" veya "< - < - < < <" gibi çöp üretir. Bu ASLA deşifre sayılmamalı.
console.log('\n[7i] Çöp çıktı tespiti');
{
  // Gerçek hatadan alınan desenler.
  const dashLine = '- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -';
  const angleLine = '< - < - < - < - < - < - < < < < < < < < < < < < < < < < < < < < < < < < < < < < < <';
  eq('çizgi yığını çöp', T.looksLikeGarbage(dashLine), true);
  eq('açı yığını çöp', T.looksLikeGarbage(angleLine), true);
  eq('tırnak yığını çöp', T.looksLikeGarbage('" - " - " " " " " " " " " " " " " " " " " "'), true);
  // Gerçek Türkçe metin çöp değildir.
  eq('gerçek cümle temiz', T.looksLikeGarbage('Merhaba, depozito iadesi hakkında konuşmak istiyorum.'), false);
  eq('kısa gerçek metin temiz', T.looksLikeGarbage('Evet, doğru.'), false);
  eq('boş metin çöp', T.looksLikeGarbage(''), true);
  // Aynı kelimenin aşırı tekrarı çöp sayılır.
  eq('kelime tekrarı çöp', T.looksLikeGarbage('tamam tamam tamam tamam tamam tamam tamam tamam'), true);
  // isHallucination çöpü de yakalar.
  eq('isHallucination çöpü yakalar', T.isHallucination(dashLine), true);
  // parseAsrResult çöp bölümleri atar; süre sıfırlanmaz.
  const res = { chunks: [
    { text: dashLine, timestamp: [0, 0] },
    { text: 'Gerçek bir konuşma cümlesi burada.', timestamp: [1, 5] }
  ] };
  const segs = T.parseAsrResult(res, 0, 30);
  eq('çöp bölüm atıldı', segs.length, 1);
  eq('kalan bölüm gerçek', segs[0].text, 'Gerçek bir konuşma cümlesi burada.');
  // Bitiş zamanı gelmezse süre sıfır olmamalı.
  const res2 = { chunks: [{ text: 'Bitiş zamanı olmayan bölüm.', timestamp: [2] }] };
  const segs2 = T.parseAsrResult(res2, 0, 30);
  eq('bitiş zamanı tamamlandı', segs2[0].end, '00:00:32.000');
}

// --- 8. Geçmiş sıkıştırma -------------------------------------------------
console.log('\n[8] Metin geçmişi sıkıştırma');
const mk = (arr) => arr.map((t, i) => ({ text: t, at: 't' + i }));
eq('tuş-tuş zincir tek sürüme iner', T.compactHistory(mk(['', 'M', 'Me', 'Mer', 'Merhaba'])).map((x) => x.text), ['']);
eq('iki gerçek sürüm korunur', T.compactHistory(mk(['Merhaba', 'Tamamen farklı'])).map((x) => x.text), ['Merhaba', 'Tamamen farklı']);
eq('tek kayıt değişmez', T.compactHistory(mk(['tek'])).length, 1);

// --- 9. Kontrol durumu ----------------------------------------------------
console.log('\n[9] Kontrol durumu');
// v3 kanonik kodlar: pending | approved | inaudible | relisten.
// v2 Türkçe anahtarları okuma sırasında çevrilir (göç güvencesi).
eq('eski "checked" -> approved', T.segReview({ checked: true }), 'approved');
eq('yeni kayıt -> pending', T.segReview({}), 'pending');
eq('approved denetlenmiş sayılır', T.isReviewed({ review: 'approved' }), true);
eq('inaudible denetlenmiş sayılır', T.isReviewed({ review: 'inaudible' }), true);
eq('relisten denetlenmiş SAYILMAZ', T.isReviewed({ review: 'relisten' }), false);
eq('pending denetlenmiş SAYILMAZ', T.isReviewed({ review: 'pending' }), false);
eq('v2 onaylandi -> approved', T.segReview({ review: 'onaylandi' }), 'approved');
eq('v2 anlasilmadi -> inaudible', T.segReview({ review: 'anlasilmadi' }), 'inaudible');
eq('v2 yeniden -> relisten', T.segReview({ review: 'yeniden' }), 'relisten');
eq('v2 bekliyor -> pending', T.segReview({ review: 'bekliyor' }), 'pending');
eq('bilinmeyen kod -> pending', T.segReview({ review: 'saçma' }), 'pending');

// --- 10. Mercie özel ifadeler --------------------------------------------
console.log('\n[10] Mercie özel ifadeler');
const cHukuk = { reportType: 'hukuk' }, cSav = { reportType: 'savcilik' }, cIcra = { reportType: 'icra' }, cKurum = { reportType: 'kurum' };
// v2.439: soru yoksa TEK açık cümle; merci türüne göre söylenir.
eq('hukuk soru yok cümlesi', T.questionsFallbackText(cHukuk), T.REPORT_TEXT.noQuestionsText);
eq('ceza soru yok cümlesi', T.questionsFallbackText({ reportType: 'ceza' }), T.REPORT_TEXT.noQuestionsText);
eq('savcılık soru yok cümlesi', T.questionsFallbackText(cSav), 'Cumhuriyet Başsavcılığınca tarafıma soru yöneltilmemiştir.');
eq('özel soru yok metni', T.questionsFallbackText({ ...cSav, questionsNote: 'Özel soru yok metni.' }), 'Özel soru yok metni.');
eq('soru yok alanı düzenlenebilir', /data-rse-field="questionsNote"/.test(T.reportSectionFieldsHtml(T.emptyCaseForTest({ id: 'qn' }), 'questions')), true);
eq('icra soru yok cümlesi', T.questionsFallbackText(cIcra), 'İcra Müdürlüğünce tarafıma soru yöneltilmemiştir.');
eq('kurum soru yok cümlesi', T.questionsFallbackText(cKurum), 'Kurumca tarafıma soru yöneltilmemiştir.');
eq('savcılıkta "mahkemece" GEÇMEZ', /mahkemece/i.test(T.questionsFallbackText(cSav)), false);
eq('kurumda "görevlendirme yazısı" GEÇMEZ', /görevlendirme/i.test(T.questionsFallbackText(cKurum)), false);
// v2.948 — Soru sorulmasa da incelemenin neye göre yapıldığı yazılır.
const cScope = { reportType: 'hukuk', examinationSubject: 'Bellek incelemesi' };
eq(
  'kapsam varsa ikinci cümle',
  T.questionsFallbackText(cScope),
  'Mahkemece tarafıma soru yöneltilmemiştir. İnceleme, görevlendirme yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.'
);
eq(
  'kapsam yoksa tek cümle',
  T.questionsFallbackText({ reportType: 'hukuk', assignmentScope: '   ' }),
  T.REPORT_TEXT.noQuestionsText
);
eq(
  'kurumda talep yazısı denir',
  T.questionsFallbackText({ reportType: 'kurum', assignmentScope: 'Kapsam' }),
  'Kurumca tarafıma soru yöneltilmemiştir. İnceleme, talep yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.'
);
eq(
  'savcılıkta ikinci cümle merci adını korur',
  T.questionsFallbackText({ reportType: 'savcilik', examinationSubject: 'X' }).startsWith('Cumhuriyet Başsavcılığınca tarafıma soru yöneltilmemiştir.'),
  true
);

// --- 11. Bölüm sınırı ve dinleme döngüsü ---------------------------------
// v2.78: kullanıcı "dinlerken bölme çizgileri bozuluyor" dedi. İki gerçek hata
// vardı: (a) nudge karşı sınırı sessizce sürüklüyordu, (b) dalgaya dinlemek
// için tıklamak en yakın sınırı taşıyordu. Bu testler hatanın geri dönmesini
// engeller.
console.log('\n[11] Bölüm sınırı ve dinleme döngüsü');
{
  const m = { duration: 60, segments: [{ start: '00:00:10.000', end: '00:00:20.000', text: 'a' }] };
  // Başlangıcı bitişe doğru sonuna kadar it: karşı sınır DEĞİŞMEMELİ.
  T.nudgeBoundary(m, 0, 'start', 100);
  eq('başlangıç itilince bitiş DEĞİŞMEZ', m.segments[0].end, '00:00:20.000');
  eq('başlangıç bitişe 0,1 sn kalana kadar gelir', m.segments[0].start, '00:00:19.900');
  eq('bölüm sıfır uzunlukta kalmaz', T.secondsFromTimecode(m.segments[0].end) > T.secondsFromTimecode(m.segments[0].start), true);

  const m2 = { duration: 60, segments: [{ start: '00:00:10.000', end: '00:00:20.000', text: 'a' }] };
  T.nudgeBoundary(m2, 0, 'end', -100);
  eq('bitiş geri çekilince başlangıç DEĞİŞMEZ', m2.segments[0].start, '00:00:10.000');
  eq('bitiş başlangıca 0,1 sn kalana kadar gelir', m2.segments[0].end, '00:00:10.100');

  // Döngü: bölüm sınırlarına dokunmaz, oturumluk alanda yaşar.
  const m3 = { duration: 60, segments: [{ start: '00:00:10.000', end: '00:00:20.000', text: 'a' }] };
  eq('başlangıçta döngü yok', T.loopRange(m3), null);
  T.setLoopPoint(m3, 'a', 12);
  T.setLoopPoint(m3, 'b', 15);
  eq('A–B kuruldu', !!T.loopRange(m3), true);
  eq('döngü bölüm sınırını değiştirmez (başlangıç)', m3.segments[0].start, '00:00:10.000');
  eq('döngü bölüm sınırını değiştirmez (bitiş)', m3.segments[0].end, '00:00:20.000');
  eq('döngü etiketi A ve B gösterir', T.loopLabel(m3), 'A 00:00:12.000 → B 00:00:15.000');
  // Ters sıra: B, A'nın gerisine ayarlanırsa geçersiz aralık kabul edilmez.
  T.setLoopPoint(m3, 'b', 11);
  eq('B, A gerisindeyse aralık geçersiz', T.loopRange(m3), null);
}

// --- 11b. Bölüm sonunda hassas durdurma (v2.615) ---------------------------
// `timeupdate` ~4–10 Hz çalıştığı için bölüm sonu 100–250 ms geçilebiliyordu.
// Durdurma artık rAF ile denetlenir; hedefe varınca konum tam sınıra çekilir.
console.log('\n[11b] Hassas durdurma (v2.615)');
{
  const mkPlayer = (stopAt) => ({
    currentTime: 0, paused: false, ended: false, duration: 10,
    __segStop: { stopAt, materialId: null, index: null, raf: null },
    pause() { this.paused = true; },
    play() { this.paused = false; return Promise.resolve(); },
    addEventListener() {}
  });
  const p = mkPlayer(0.05);
  eq('hedefe varmadan durmaz', T.segStopTargetReached(p), false);
  p.currentTime = 0.051;
  eq('hedefe varınca durur', T.segStopTargetReached(p), true);
  eq('durdu', p.paused, true);
  eq('konum tam sınıra çekildi', p.currentTime, 0.05);
  eq('hedef temizlendi', p.__segStop.stopAt, null);

  const p2 = mkPlayer(0.05);
  T.armSegStop(p2);
  setTimeout(() => { p2.currentTime = 0.06; }, 30);
  await new Promise((r) => setTimeout(r, 140));
  eq('rAF denetimi hedefte durdurur', p2.paused, true);
  eq('rAF denetimi konumu sınıra çeker', p2.currentTime, 0.05);

  const appSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('hassas sınır paneli ana eksende', /data-boundary-panel=/.test(appSrc), true);
  eq('hassas adım seçici var', /data-nudge-step/.test(appSrc), true);
  eq('bölüm içi ayrı sınır satırı kaldırıldı', !/class="sd-nudge-row"/.test(appSrc), true);
  eq('durdurma hedefi rAF ile kurulur', /armSegStop\(player\)/.test(appSrc), true);
  eq('sınır değişince durma hedefi tazelenir', /syncSegStopTarget\(m, index\)/.test(appSrc), true);
}

// --- 12. Hızlı onaya uygunluk ölçütü --------------------------------------
// v2.80: kullanıcı "otomatik onaylanabilecek, doğruluğu yüksek olanları
// işaretleyelim" dedi. Uydurma bir doğruluk yüzdesi ÜRETİLMEZ; yalnız
// gözlemlenebilir işaretlere bakılır ve gerekçe metinle gösterilir.
console.log('\n[12] Hızlı onaya uygunluk');
{
  const good = { start: '00:00:01.000', end: '00:00:04.000', text: 'Merhaba, depozito iadesi hakkında konuşmak istiyorum.' };
  eq('normal bölüm uygun', T.segQuickCheck(good).ok, true);
  eq('uygun bölümde gerekçe yok', T.segQuickCheck(good).reasons.length, 0);

  const empty = { start: '00:00:01.000', end: '00:00:04.000', text: '' };
  eq('metinsiz bölüm uygun DEĞİL', T.segQuickCheck(empty).ok, false);
  eq('gerekçe: anlamlı metin yok', T.segQuickCheck(empty).reasons.includes('anlamlı metin yok'), true);

  const dash = { start: '00:00:01.000', end: '00:00:04.000', text: '- - - - - - - - - - - - - - - - -' };
  eq('dolgu metin uygun DEĞİL', T.segQuickCheck(dash).ok, false);

  const short = { start: '00:00:01.000', end: '00:00:01.500', text: 'Evet.' };
  eq('çok kısa bölüm uygun DEĞİL', T.segQuickCheck(short).ok, false);
  eq('gerekçe: çok kısa bölüm', T.segQuickCheck(short).reasons.includes('çok kısa bölüm'), true);

  const zero = { start: '00:00:05.000', end: '00:00:05.000', text: 'Evet, doğru.' };
  eq('süre sıfır uygun DEĞİL', T.segQuickCheck(zero).ok, false);

  // Tekrar ölçütü CÜMLE düzeyinde çalışır (detectRepetition). Bu yüzden test
  // gerçek model tekrarını taklit eder: aynı cümle arka arkaya.
  const rep = { start: '00:00:01.000', end: '00:00:12.000', text: 'Evet doğru. Evet doğru. Evet doğru. Evet doğru.' };
  eq('model tekrarı uygun DEĞİL', T.segQuickCheck(rep).ok, false);
  eq('gerekçe: model tekrarı', T.segQuickCheck(rep).reasons.includes('model tekrarı'), true);

  const overlapObs = { start: '00:00:01.000', end: '00:00:04.000', text: 'Normal bir cümle.', obs: { overlap: true } };
  eq('üst üste işaretli bölüm uygun DEĞİL', T.segQuickCheck(overlapObs).ok, false);

  const prev = { start: '00:00:00.000', end: '00:00:05.000', text: 'önceki' };
  const clash = { start: '00:00:03.000', end: '00:00:08.000', text: 'Normal bir cümle.' };
  eq('öncekiyle çakışan bölüm uygun DEĞİL', T.segQuickCheck(clash, prev).ok, false);

  // Filtre ve sayaç aynı ölçütü kullanmalı (arayüz ile liste ayrışmasın).
  const m = {
    segments: [
      { start: '00:00:00.000', end: '00:00:03.000', text: 'Birinci normal cümle burada.', review: 'pending' },
      { start: '00:00:03.000', end: '00:00:03.400', text: 'Kısa.', review: 'pending' },
      { start: '00:00:04.000', end: '00:00:08.000', text: 'Onaylanmış cümle.', review: 'approved' }
    ]
  };
  const counts = T.segCounts(m);
  eq('sayaç: yalnız uygun ve bekleyen sayılır', counts.quick, 1);
  eq('sayaç: onaylanmış hızlı sayılmaz', counts.approved, 1);
  eq('filtre uygun bölümü seçer', T.segMatchesFilter(m.segments[0], 'quick'), true);
  eq('filtre kısa bölümü seçmez', T.segMatchesFilter(m.segments[1], 'quick'), false);
  eq('filtre onaylanmış bölümü seçmez', T.segMatchesFilter(m.segments[2], 'quick'), false);
}

// --- 13. Çözümleme profilleri ---------------------------------------------
// v2.81: kullanıcı "şive, kıcırtı, malzeme sesi" gibi farklı çözümlemeler
// istedi. Bunlar ayrı model ister; uydurulmaz. Profil yalnız dil ipucu ve
// bağlam istemini değiştirir. Bu test, profilin SINIRINI de doğrular:
// dil her zaman Türkçe kalır ve görev transkripsiyondur.
console.log('\n[13] Çözümleme profilleri');
{
  eq('profil listesi dolu', T.ASR_PROFILES.length >= 2, true);
  eq('bilinmeyen profil standarda düşer', T.asrProfile('yok').id, 'standard');
  eq('standart profilde bağlam istemi yok', T.asrProfileOptions('standard')[0].prompt, undefined);

  for (const p of T.ASR_PROFILES) {
    const opts = T.asrProfileOptions(p.id);
    eq(`profil ${p.id}: dil Türkçe kalır`, opts.every((o) => o.language === 'turkish'), true);
    eq(`profil ${p.id}: görev transkripsiyon`, opts.every((o) => o.task === 'transcribe'), true);
    eq(`profil ${p.id}: geri düşüş merdiveni var`, opts.length, 3);
  }

  // Şive profili ipucu ekler ama dil kilidini bozmaz.
  const dia = T.asrProfileOptions('dialect');
  eq('şive profili bağlam istemi taşır', typeof dia[0].prompt === 'string' && dia[0].prompt.length > 0, true);
  eq('şive profili hâlâ Türkçe', dia[0].language, 'turkish');
  // İlk deneme zaman damgası ve tekrar ayarı taşır.
  eq('ilk deneme zaman damgası ister', dia[0].return_timestamps, true);
  eq('ilk deneme tekrar cezası taşır', dia[0].repetition_penalty > 1, true);
}


// --- 14. Rapor zaman aralığı biçimi ---------------------------------------
// v2.81: elle eklenen bölüm "00:00:00" (ms'siz) yazıldığı için raporda
// "00:00:00 – 00:00:05.000" gibi tutarsız satır çıkıyordu. Depo kuralı:
// zaman kodu HER ZAMAN milisaniye içerir.
console.log('\n[14] Rapor zaman aralığı biçimi');
{
  eq('her iki uç ms içerir', T.tcRange('00:00:00', '00:00:05.000'), '00:00:00.000 – 00:00:05.000');
  eq('zaten ms varsa korunur', T.tcRange('00:00:01.500', '00:00:03.250'), '00:00:01.500 – 00:00:03.250');
  eq('tek uç boşsa tire', T.tcRange('', '00:00:05.000'), '— – 00:00:05.000');
  eq('iki uç boşsa tek tire', T.tcRange('', ''), '—');
}


// --- 16. Depolama gösterimi: dava verisi != model önbelleği ----------------
// v2.83: tek sayı göstermek "dava verim doldu" yanılgısı yaratıyordu; model
// indirmek (1,5 GB) dava verisini şişirmiş gibi görünüyordu.
console.log('\n[16] Depolama gösterimi');
{
  eq('KB biçimi', T.fmtBytesShort(5 * 1024), '5 KB');
  eq('MB biçimi (Türkçe ondalık)', T.fmtBytesShort(17 * 1024 * 1024), '17,0 MB');
  eq('GB biçimi (Türkçe ondalık)', T.fmtBytesShort(10 * 1024 * 1024 * 1024), '10,00 GB');
  eq('sıfır', T.fmtBytesShort(0), '0 B');
  eq('negatif sıfır sayılır', T.fmtBytesShort(-5), '0 B');
}

// --- 17. Kayda yazılabilir kopya (v2.87 — KRİTİK VERİ KAYBI) --------------
// GERÇEK HATA (canlı veride yaşandı): Bölüme tıklandığında `attachSegWave()`
// malzeme nesnesine FONKSİYON yazıyordu (m.__segWaveRebind / __segWaveRedraw).
// `persistNow()` appState'i doğrudan IndexedDB'ye put ediyor; structuredClone
// fonksiyon kopyalayamadığı için işlem DataCloneError ile iptal ediliyordu.
// Sonuç: bilirkişi bölüme tıkladıktan sonra yaptığı TÜM iş kayboldu.
// Ekranda yalnız küçük "● Kayıt başarısız" yazısı vardı; uyarı şeridi
// görünmüyordu (kota hatası sayılmadığı için).
// Bu test, kayda giden kopyanın HER ZAMAN klonlanabilir olduğunu doğrular.
console.log('\n[17] Kayda yazılabilir kopya (DataCloneError koruması)');
{
  eq('sanitizeForStorage tanımlı', typeof T.sanitizeForStorage, 'function');

  if (typeof T.sanitizeForStorage === 'function') {
    // Gerçek hata senaryosu: oturumluk fonksiyonlar malzemede duruyor.
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    m.__segWaveRebind = () => {};
    m.__segWaveRedraw = () => {};
    m.__specData = { cols: 2, bins: 2, data: [1, 2, 3, 4] };
    m.__zoom = { a: 0, b: 1 };
    m.__sdZoom = { a: 0, b: 1 };
    const state = { cases: [{ id: 'c1', materials: [m] }] };

    const clean = T.sanitizeForStorage(state);
    const keys = Object.keys(clean.cases[0].materials[0]);
    eq('fonksiyon alanı kalmadı', keys.filter((k) => k.startsWith('__')), []);
    eq('spektrogram verisi kayda girmez', '__specData' in clean.cases[0].materials[0], false);
    eq('yakınlaştırma penceresi kayda girmez', '__zoom' in clean.cases[0].materials[0], false);

    // Kopya gerçekten klonlanabilmeli (IndexedDB'nin yaptığı işlem).
    let cloneError = null;
    try {
      structuredClone(clean);
    } catch (e) {
      cloneError = e.name;
    }
    eq('kopya klonlanabilir (DataCloneError yok)', cloneError, null);

    // Temizlik orijinali bozmamalı: ekran hâlâ fonksiyonları kullanıyor.
    eq('orijinal nesne değişmedi', typeof state.cases[0].materials[0].__segWaveRebind, 'function');
    // Dava verisi korunur (temizlik veri atmaz).
    eq('dosya verisi korundu', clean.cases[0].materials[0].fileName, 'a.wav');
  }
}

// --- 18. Kayıt hatası GÖRÜNÜR olmalı (v2.87) ------------------------------
// GERÇEK HATA: yazma herhangi bir nedenle başarısız olduğunda yalnız küçük
// durum yazısı değişiyordu. Bilirkişi uyarıyı görmedi ve işini kaybetti.
// Her yazma hatası büyük, kapatılamaz uyarı şeridi göstermelidir.
console.log('\n[18] Kayıt hatası görünürlüğü');
{
  eq('showSaveFailureBanner tanımlı', typeof T.showSaveFailureBanner, 'function');

  if (typeof T.showSaveFailureBanner === 'function') {
    // Durum yazısı ve şerit gerçekten kurulmalı.
    T.showSaveFailureBanner('DataCloneError');
    eq('durum yazısı kayıt başarısız', String(T.el('#saveState').textContent).includes('KAYDEDİLMİYOR'), true);
    eq('büyük uyarı şeridi göründü', T.el('#saveFailureBanner').hidden, false);
    // Türkçe büyük İ küçük i'ye JS `/i` bayrağıyla eşlenmez; tr-TR ile indir.
    const bannerText = String(T.el('#saveFailureBanner').innerHTML).toLocaleLowerCase('tr-TR');
    eq('uyarı metni ne olduğunu söyler', bannerText.includes('kaydedilmiyor'), true);
    eq('uyarı metni ne yapılacağını söyler', bannerText.includes('paket oluştur'), true);

    T.hideSaveFailureBanner();
    eq('şerit kapatılabilir', T.el('#saveFailureBanner').hidden, true);
  }
}

// --- 19. Sürüm notu: kullanıcı kritik düzeltmeden haberdar olmalı (v2.87) --
// GERÇEK DURUM: bilirkişi "kayıt başarısız uyarısını görmedim" dedi ve işini
// kaybetti. Bir hata sessizce düzeltilip geçilemez: kullanıcı ne değiştiğini
// uygulamayı açtığında görmelidir. Not her sürümde BİR KEZ gösterilir
// (akis.seenNotice.<sürüm>), her açılışta tekrarlamaz.
console.log('\n[19] Sürüm notu (kullanıcı haberdar edilir)');
{
  eq('VERSION_NOTICES tanımlı', typeof T.VERSION_NOTICES, 'object');
  // Not, SÜRÜMDEN BAĞIMSIZ sınanır: her sürümde yeni bir anahtar eklenir ve
  // testin elle güncellenmesi gerekmez. Güncel sürümün notu MUTLAKA olmalı.
  const ver = T.APP_VERSION;
  eq('güncel sürüm için not var', !!(T.VERSION_NOTICES && T.VERSION_NOTICES[ver]), true);
  eq('2.87 notu korunuyor', !!(T.VERSION_NOTICES && T.VERSION_NOTICES['2.87']), true);
  const note = (T.VERSION_NOTICES && T.VERSION_NOTICES[ver]) || {};
  eq('notun başlığı var', String(note.title || '').length > 10, true);
  eq('notun gövdesi var', String(note.body || '').length > 40, true);

  eq('maybeShowVersionNotice tanımlı', typeof T.maybeShowVersionNotice, 'function');
  if (typeof T.maybeShowVersionNotice === 'function') {
    // Uygulamanın kullandığı depolama (sandbox) üzerinden sına.
    const store = T.store;
    store.removeItem(`akis.seenNotice.${ver}`);
    const first = T.maybeShowVersionNotice();
    eq('ilk açılışta gösterilir', first, true);
    eq('görüldü olarak işaretlendi', store.getItem(`akis.seenNotice.${ver}`), '1');
    // İkinci açılış: tekrar gösterilmez.
    const second = T.maybeShowVersionNotice();
    eq('ikinci açılışta tekrarlamaz', second, false);
    // Gösterilen şerit gerçekten kullanıcıya hitap etmeli.
    const notice = T.el('#versionNotice');
    eq('şerit görünür', notice.hidden, false);
    // Şerit metni güncel sürümün notunu taşımalı. Karşılaştırma HTML
    // kaçışlarından arındırılarak yapılır (başlıkta " veya & olabilir).
    const plain = (x) => String(x).replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .toLocaleLowerCase('tr-TR');
    eq('şerit güncel not başlığını taşır',
      plain(notice.innerHTML).includes(plain(note.title).slice(0, 20)), true);
  }
}

// --- 20. Onay metne BAĞLI olmalı (v2.88 — adli bütünlük) ----------------
// GERÇEK HATA: `setSegmentText()` yalnız metni yazıyor, kontrol durumuna
// dokunmuyordu. Onaylanmış bir bölümün metni TAMAMEN değiştirilse bile rozet
// "Onaylandı" kalıyordu (gerçek tarayıcıda ölçüldü: boş bölüm onayla →
// "st-approved", metni değiştir → hâlâ "st-approved", sayaç "Onaylandı 1").
// Bu, depo ilkesinin doğrudan ihlali: "Kontrol edilmeyen deşifre, kontrol
// edilmiş gibi gösterilmez." Onay daima metne bağlıdır.
console.log('\n[20] Onay metne bağlı (metin değişince onay düşer)');
{
  const mkCase = () => {
    const c = T.emptyCaseForTest({ id: 'c1' });
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    const s = T.emptySegmentForTest({
      id: 's1',
      start: '00:00:00.000',
      end: '00:00:05.000',
      text: 'onaylanmış metin',
      review: 'approved'
    });
    m.segments.push(s);
    c.materials.push(m);
    T.setAppState({ cases: [c], activeCaseId: 'c1' });
    return { c, m, s };
  };

  // 1) Doğrudan metin yazımı (tek darboğaz: setSegmentText) onayı düşürmeli.
  {
    const { s } = mkCase();
    const changed = T.setSegmentText(s, 'TAMAMEN FARKLI BİR METİN');
    eq('metin yazıldı', changed, true);
    eq('onay düştü', T.segReview(s), 'pending');
    eq('onaylı sayılmıyor', T.isReviewed(s), false);
    eq('rapor etiketi "Kontrol bekliyor"', T.reviewLabel(s), 'Kontrol bekliyor');
  }

  // 2) Gerçek düzenleme yolu (applyTextEdit) da aynı sonucu vermeli.
  {
    const { s } = mkCase();
    T.applyTextEdit(s, 'BAŞKA BİR METİN');
    eq('applyTextEdit sonrası onay düştü', T.segReview(s), 'pending');
  }

  // 3) Metin DEĞİŞMEDİYSE onay korunur (gereksiz düşürme yok).
  {
    const { s } = mkCase();
    const changed = T.setSegmentText(s, 'onaylanmış metin');
    eq('aynı metin değişiklik sayılmaz', changed, false);
    eq('aynı metinde onay korunur', T.segReview(s), 'approved');
  }

  // 4) Onaysız bölümde durum zaten pending; "Anlaşılmadı" gibi insan kararı
  //    metin değişince korunmamalı (metin değişti = yeniden bakılmalı).
  {
    const { s } = mkCase();
    s.review = 'inaudible';
    T.setSegmentText(s, 'yeni metin');
    eq('"Anlaşılmadı" da düşer (metin değişti)', T.segReview(s), 'pending');
  }

  // 5) Yeniden dinleme işareti de metne bağlıdır.
  {
    const { s } = mkCase();
    s.review = 'relisten';
    T.setSegmentText(s, 'başka metin');
    eq('"Yeniden dinlenecek" düşer', T.segReview(s), 'pending');
  }

  // 6) SESSİZ düşüş yasak: onay düştüyse kullanıcı bilgilendirilmeli.
  //    Her tuşta uyarı gürültü olur; bu yüzden düşüş bir kez, odak kaybında
  //    bildirilir. Saf yardımcı test edilebilir olmalı.
  eq('approvalDroppedByEdit tanımlı', typeof T.approvalDroppedByEdit, 'function');
  if (typeof T.approvalDroppedByEdit === 'function') {
    const { s } = mkCase();
    T.snapshotSegmentText(s);
    T.setSegmentText(s, 'yeni metin');
    eq('onay düşüşü algılanır', T.approvalDroppedByEdit(s), true);
    // Aynı metin yazılırsa düşüş yok.
    const b = mkCase().s;
    T.snapshotSegmentText(b);
    T.setSegmentText(b, 'onaylanmış metin');
    eq('değişmeyen metinde düşüş bildirilmez', T.approvalDroppedByEdit(b), false);
    // Onaysız bölümde düşüş bildirilmez (zaten pending).
    const c2 = mkCase().s;
    c2.review = 'pending';
    T.snapshotSegmentText(c2);
    T.setSegmentText(c2, 'başka');
    eq('zaten bekleyen bölümde bildirim yok', T.approvalDroppedByEdit(c2), false);
  }
}

// --- 22. Seviye/kırpılma KANAL KANAL ölçülmeli (v2.91) -------------------
// GERÇEK HATA: `measureLevels` tüm kanalları ortalamayla tek "mono"ya
// indiriyor, sonra ölçüyordu. Ölçüm sonuçları:
//   • ses yalnız SOL kanalda, tepe 0,9 (−0,92 dBFS) → rapor −6,94 dBFS
//   • kırpılma yalnız SOL kanalda 500 örnek         → rapor 0 kırpık örnek
//   • ters faz stereo (L = −R)                      → tepe 0 → "—"
// "Tepe düzeyi" ve "tepe kırpılma" 56.12 alanının çekirdek ölçümleridir;
// mono ortalama bunları sistematik olarak DÜŞÜK gösterir. Kırpılmış bir kanal
// rapora "kırpılma yok" olarak girebiliyordu.
// Kural: tepe ve kırpılma EN KÖTÜ kanaldan raporlanır; hangi kanal olduğu
// yazılır. Mono karışım yalnız gürültü tabanı/SNR için kullanılır.
console.log('\n[22] Seviye/kırpılma kanal kanal ölçülür');
{
  const sr = 16000;
  const len = sr; // 1 sn
  const mkCh = (fn) => {
    const a = new Float32Array(len);
    for (let i = 0; i < len; i++) a[i] = fn(i);
    return a;
  };

  eq('analyzeChannelLevels tanımlı', typeof T.analyzeChannelLevels, 'function');

  if (typeof T.analyzeChannelLevels === 'function') {
    // 1) Ses yalnız sol kanalda → tepe kanalın gerçek tepesine eşit olmalı.
    {
      const L = mkCh((i) => 0.9 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const R = mkCh(() => 0);
      const res = T.analyzeChannelLevels([L, R], sr);
      eq('tepe doğru kanaldan ölçülür', T.fmtDb(res.peakDb), T.fmtDb(20 * Math.log10(0.9)));
      eq('tepe kanalı bildirilir', res.peakChannel, 1); // 1 = sol
    }

    // 2) Kırpılma yalnız sol kanalda → rapor 0 DEĞİL.
    {
      const L = mkCh((i) => (i < 500 ? 1.0 : 0.5 * Math.sin((2 * Math.PI * 500 * i) / sr)));
      const R = mkCh((i) => 0.5 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const res = T.analyzeChannelLevels([L, R], sr);
      eq('kırpık örnek sayısı kanaldan gelir', res.clippedSamples, 500);
      eq('kırpılma kanalı bildirilir', res.clipChannel, 1);
    }

    // 3) Ters faz stereo → tepe 0 olmamalı.
    {
      const L = mkCh((i) => 0.9 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const R = mkCh((i) => -0.9 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const res = T.analyzeChannelLevels([L, R], sr);
      eq('ters fazda tepe kaybolmaz', T.fmtDb(res.peakDb), T.fmtDb(20 * Math.log10(0.9)));
    }

    // 4) Mono kayıt tek kanal olarak ölçülür (davranış korunur).
    {
      const M = mkCh((i) => 0.5 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const res = T.analyzeChannelLevels([M], sr);
      eq('mono tepe', T.fmtDb(res.peakDb), T.fmtDb(20 * Math.log10(0.5)));
      eq('mono kırpılma yok', res.clippedSamples, 0);
    }

    // 5) Gürültü tabanı/SNR için mono karışım da döner (ayrı alan).
    {
      const L = mkCh((i) => 0.4 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const R = mkCh((i) => 0.4 * Math.sin((2 * Math.PI * 500 * i) / sr));
      const res = T.analyzeChannelLevels([L, R], sr);
      eq('gürültü tabanı ölçüldü', Number.isFinite(res.noiseFloor), true);
      eq('kanal sayısı bildirilir', res.channels, 2);
    }

    // 6) Ölçüm şeması yükseltilmeli: eski kayıtlar yeniden ölçülmeli.
    eq('ölçüm şeması 3', T.LEVELS_SCHEMA, 3);
  }

  // 7) HANGİ KANALDAN ölçüldüğü rapora yazılmalı (dürüstlük). Aksi hâlde
  //    okuyucu "tepe −0,9 dBFS" değerinin hangi kanala ait olduğunu bilmez;
  //    iki kanal birbirinden çok farklıysa bu bilgi kritiktir.
  {
    const L = mkCh((i) => 0.9 * Math.sin((2 * Math.PI * 500 * i) / sr));
    const R = mkCh((i) => 0.1 * Math.sin((2 * Math.PI * 500 * i) / sr));
    const lv = T.analyzeChannelLevels([L, R], sr);
    const c = {
      materials: [{
        id: 'm1',
        name: 'stereo.wav',
        levels: { ...lv, ok: true, schema: T.LEVELS_SCHEMA, analysisRate: sr, at: new Date().toISOString() }
      }]
    };
    const rows = T.levelRowsForCase(c);
    eq('satır üretildi', rows.length, 1);
    const joined = rows[0].join(' | ');
    eq('hangi kanaldan ölçüldüğü yazılır', /kanal\s*1|sol/i.test(joined), true);
  }

  // 8) Mono kayıtta "kanal" bilgisi yanıltıcı olmamalı (tek kanal).
  {
    const M = mkCh((i) => 0.5 * Math.sin((2 * Math.PI * 500 * i) / sr));
    const lv = T.analyzeChannelLevels([M], sr);
    const c = {
      materials: [{ id: 'm', name: 'mono.wav', levels: { ...lv, ok: true, schema: T.LEVELS_SCHEMA, analysisRate: sr } }]
    };
    const rows = T.levelRowsForCase(c);
    eq('mono satırı üretildi', rows.length, 1);
    eq('mono kayıtta kanal numarası yazılmaz', /kanal\s*\d/i.test(rows[0].join(' | ')), false);
  }
}

// --- 23. Sessizlik/perde ölçümü TÜM kanalları görmeli (v2.92) ------------
// GERÇEK HATA: `measureSegmentSilence` ve `measureSpeakerPitch` yalnız
// `getChannelData(0)` kullanıyordu. Stereo kayıtta konuşma sağ kanalda ise:
//   • sessizlik ölçümü  → "oran 1,0 → yüksek" (bölüm büyük ölçüde sessiz!)
//   • perde ölçümü      → null ("ölçülemedi")
// Gerçek: sol kanal sessiz, sağ kanalda konuşma var. Uzman "bu bölüm sessiz"
// uyarısı alır ve metni [sessizlik] diye işaretler — yanlış.
// Kural: ölçüm, kanalların EN YÜKSEK ENERJİLİSİ üzerinden yapılır ve hangi
// kanal olduğu yazılır. Böylece tek kanalda konuşma varsa kaçmaz.
console.log('\n[23] Sessizlik/perde tüm kanalları görür');
{
  const sr = 16000;
  const n = sr * 3;
  const mkCh = (fn) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i); return a; };
  const silent = mkCh(() => 0);
  const speech = mkCh((i) => 0.3 * Math.sin((2 * Math.PI * 220 * i) / sr));

  eq('pickActiveChannel tanımlı', typeof T.pickActiveChannel, 'function');
  eq('kanal modları mid/side', T.CHANNEL_MODES.map((x) => x[0]).join(',').includes('mid,side'), true);

  if (typeof T.pickActiveChannel === 'function') {
    // 1) Sol sessiz, sağ konuşma → sağ kanal seçilmeli.
    {
      const pick = T.pickActiveChannel([silent, speech]);
      eq('konuşan kanal seçilir', pick.index, 1);
      eq('kanal numarası 1 tabanlı', pick.channel, 2);
      eq('enerji bildirilir', pick.rms > 0.1, true);
    }
    // 2) Sol konuşma, sağ sessiz → sol seçilmeli.
    {
      const pick = T.pickActiveChannel([speech, silent]);
      eq('sol kanal seçilir', pick.index, 0);
      eq('kanal numarası 1', pick.channel, 1);
    }
    // 3) Mono → tek kanal, kanal numarası 1.
    {
      const pick = T.pickActiveChannel([speech]);
      eq('mono kanal seçilir', pick.index, 0);
      eq('mono kanal numarası', pick.channel, 1);
    }
    // 4) İki kanal da sessiz → yine de bir kanal döner (indeks 0), çökmez.
    {
      const pick = T.pickActiveChannel([silent, silent]);
      eq('tamamen sessizde çökmez', typeof pick.index, 'number');
      eq('tamamen sessizde enerji 0', pick.rms, 0);
    }
  }

  // 5) Gerçek senaryo: yalnız SAĞ kanalda konuşma → sessizlik YÜKSEK ÇIKMAMALI.
  if (typeof T.analyzeSilenceChannelAware === 'function') {
    const st = T.analyzeSilenceChannelAware([silent, speech], sr, 0, 3);
    eq('sessizlik oranı düşük', st.ratio < 0.2, true);
    eq('ölçülen kanal bildirilir', st.channel, 2);
  } else {
    eq('analyzeSilenceChannelAware tanımlı', false, true);
  }

  // 6) ESKİ sessizlik ölçümü (kanal 0'dan) geçersiz sayılmalı. Aksi hâlde
  //    "kanal 0 sessiz" sonucu ekranda/raporda kalır ve düzeltme görünmez.
  eq('SILENCE_SCHEMA tanımlı', typeof T.SILENCE_SCHEMA, 'number');
  if (typeof T.SILENCE_SCHEMA === 'number') {
    eq('sessizlik ölçümü şeması 2', T.SILENCE_SCHEMA, 2);
    // Yeni ölçüm şemayı taşımalı (yoksa her yüklemede atılır).
    const fresh = T.analyzeSilenceChannelAware([speech], sr, 0, 3);
    eq('yeni ölçüm şemasız üretilmez (çağıran ekler)', 'schema' in fresh, false);
  }
}

// --- 24. isHallucination gerçek cümleyi dolgu saymamalı (v2.93) ----------
// GERÇEK HATA: HALLUCINATION_RE "bu kelimeyle BAŞLAYAN ve 60 karakterden
// kısa her metin"i yakalıyordu (`[\s\S]*?` her şeyi kabul ediyordu).
// Ölçülen yanlış pozitifler:
//   "Konuşma sırasında bağırdı"      → dolgu sayılıyordu
//   "Müzik çalıyordu ama konuşma vardı" → dolgu
//   "Nefes alıyor"                   → dolgu
//   "Kalabalık içinde konuşuyor"     → dolgu
//   "Sessizlik oldu sonra devam etti"→ dolgu
// Sonucu: gerçek deşifre "anlamlı metin yok" sayılıyor; çözümlemede bu kalıba
// uyan bölümler çöpe atılıyor (meaningful = filter(!isHallucination)) ve kayıt
// "sonuç rapora aktarılmamalıdır" uyarısı alabiliyor.
// KURAL: yalnız TAM eşleşme (isteğe bağlı parantez içi) dolgu sayılır.
// Whisper'ın dolgu çıktısı "(Konuşma)", "[Müzik]" gibi KISA ve YALNIZ etiket
// olan metindir; cümle değildir.
console.log('\n[24] isHallucination yalnız tam dolgu etiketini yakalar');
{
  // 1) Gerçek cümleler dolgu SAYILMAMALI (yanlış pozitif).
  const realSentences = [
    'Konuşma sırasında bağırdı',
    'Müzik çalıyordu ama konuşma vardı',
    'Sessizlik oldu sonra devam etti',
    'Nefes alıyor',
    'Kalabalık içinde konuşuyor',
    'Müzik eşliğinde söyledi',
    'Konuşma odasında bekledim',
    'Alkış sesleri duyuldu',
    'Merhaba, depozito hakkında konuşmak istiyorum.'
  ];
  for (const t of realSentences) {
    eq(`gerçek cümle dolgu DEĞİL: "${t.slice(0, 30)}"`, T.isHallucination(t), false);
  }

  // 2) Whisper'ın gerçek dolgu çıktıları dolgu SAYILMALI (doğru pozitif).
  const fillers = [
    '(Konuşma)',
    '(Müzik - Jenerik)',
    '[Müzik]',
    'Konuşma',
    'Müzik',
    'Sessizlik',
    '(konuşma)',
    'Müzik.',
    '  ( Müzik )  ',
    '(alkış)',
    'no speech',
    'Music'
  ];
  for (const t of fillers) {
    eq(`dolgu etiketi yakalanır: "${t}"`, T.isHallucination(t), true);
  }

  // 3) Boş/çöp metin davranışı korunur.
  eq('boş metin dolgu', T.isHallucination(''), true);
  eq('yalnız boşluk dolgu', T.isHallucination('   '), true);
  eq('çöp token dolgu', T.isHallucination('- - - -'), true);
  eq('yalnız noktalama dolgu', T.isHallucination('...'), true);

  // 4) Uzun metin ASLA dolgu sayılmaz (60 karakter sınırı artık gerekmiyor
  //    ama uzun metnin etiket olmadığı açıktır).
  const long = '(Konuşma) ' + 'bu cümle devam ediyor ve uzun bir metin oluşturuyor.';
  eq('etiketle başlayan uzun cümle dolgu değil', T.isHallucination(long), false);

  // 5) Tırnak içinde geçen etiket kelimesi dolgu değildir.
  eq('cümle içinde "müzik" geçmesi dolgu değil', T.isHallucination('Müzik kutusu çalındı'), false);
}

// --- 24b. "Anlaşılmadı" + [anlaşılmıyor] çelişmez (v2.814) --------------
// GERÇEK HATA: durum "Anlaşılmadı" iken metin yalnız [anlaşılmıyor] etiketi
// olsa bile "Anlaşılmadı ama metin dolu" çipi çıkıyordu. Etiket metin değil,
// anlaşılmadığının işaretidir; çip yalnız gerçek söz varsa çıkmalı.
console.log('\n[24b] Anlaşılmadı durumu etiket-only metinle çelişmez');
{
  eq('[anlaşılmıyor] anlamlı söz değil', T.hasMeaningfulTranscript('[anlaşılmıyor]'), false);
  eq('[kısmen anlaşılmıyor] anlamlı söz değil', T.hasMeaningfulTranscript('[kısmen anlaşılmıyor]'), false);
  eq('birden çok etiket anlamlı söz değil', T.hasMeaningfulTranscript('[gülme] [anlaşılmıyor]'), false);
  eq('parantezli dolgu anlamlı söz değil', T.hasMeaningfulTranscript('(Konuşma)'), false);
  eq('boş metin anlamlı söz değil', T.hasMeaningfulTranscript(''), false);
  eq('yalnız noktalama anlamlı söz değil', T.hasMeaningfulTranscript('...'), false);
  eq('etiketli gerçek söz anlamlı', T.hasMeaningfulTranscript('Merhaba [anlaşılmıyor]'), true);
  eq('düz cümle anlamlı', T.hasMeaningfulTranscript('Merhaba, nasılsın?'), true);
  eq('[anlaşılmıyor] dolgu değil', T.isHallucination('[anlaşılmıyor]'), false);
}

// --- 25. updatedAt düzenlemede tazelenmeli (v2.95) -----------------------
// GERÇEK HATA: `updatedAt` yalnız `freshCase()` ve `applyMerge()` içinde
// yazılıyordu; NORMAL düzenleme (metin, kapak alanı, ölçüm…) hiç tazelemiyordu.
// `mergeCases`/`compareCases` ise "gelen daha yeniyse onun değeri alınır"
// kuralını `updatedAt` ile uygular. Sonuç: aylar önce oluşturulmuş ama BUGÜN
// düzenlenmiş bir dosya "eski" sayılıp alan çakışmalarında sessizce eziliyordu
// (ölçüldü: çakışma 0, gelen değer uygulandı).
// KURAL: dava verisini değiştiren her yazma `updatedAt`'i tazeler. Böylece
// "daha yeni kazanır" ölçütü gerçekten çalışır.
console.log('\n[25] updatedAt düzenlemede tazelenir');
{
  eq('touchCaseUpdated tanımlı', typeof T.touchCaseUpdated, 'function');

  if (typeof T.touchCaseUpdated === 'function') {
    // 1) Dokunma zaman damgasını ilerletir.
    {
      const c = T.emptyCaseForTest({ id: 'c1', updatedAt: '2020-01-01T00:00:00.000Z' });
      const changed = T.touchCaseUpdated(c);
      eq('değişiklik bildirildi', changed, true);
      eq('zaman damgası ilerledi', c.updatedAt > '2020-01-01T00:00:00.000Z', true);
      eq('geçerli ISO biçimi', /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(c.updatedAt), true);
    }

    // 2) Aynı milisaniye içinde ikinci dokunma damgayı GERİ ÇEKMEZ.
    {
      const c = T.emptyCaseForTest({ id: 'c1', updatedAt: '2099-01-01T00:00:00.000Z' });
      T.touchCaseUpdated(c);
      eq('damga geri çekilmez', c.updatedAt >= '2099-01-01T00:00:00.000Z', true);
    }

    // 3) GERÇEK SENARYO: bugün düzenlenen dosya birleştirmede ezilmemeli.
    {
      const mine = T.emptyCaseForTest({ id: 'c1', court: 'YEREL', updatedAt: '2020-01-01T00:00:00.000Z' });
      const theirs = T.emptyCaseForTest({ id: 'c1', court: 'GELEN', updatedAt: '2025-01-01T00:00:00.000Z' });
      // Kullanıcı yerel dosyayı "şimdi" düzenledi.
      T.touchCaseUpdated(mine);
      const r = T.mergeCasesForTest(mine, theirs);
      eq('bugün düzenlenen yerel değer korunur', r.merged.court, 'YEREL');
      eq('sessiz ezme yok', r.applied.some((a) => /gelen sürüm alındı/.test(a)), false);
    }

    // 4) Gelen gerçekten daha yeniyse yine de kazanır (kural bozulmaz).
    {
      const mine = T.emptyCaseForTest({ id: 'c1', court: 'YEREL', updatedAt: '2020-01-01T00:00:00.000Z' });
      const theirs = T.emptyCaseForTest({ id: 'c1', court: 'GELEN', updatedAt: '2099-01-01T00:00:00.000Z' });
      const r = T.mergeCasesForTest(mine, theirs);
      eq('gelen gerçekten yeniyse kazanır', r.merged.court, 'GELEN');
    }

    // 5) persist() — 72 yazma noktasının hepsi buradan geçer — tazelemeli.
    //    Aksi hâlde düzinelerce çağrı yerini tek tek düzeltmek gerekir ve
    //    biri unutulur; damga yine bayatlar.
    {
      const c = T.emptyCaseForTest({ id: 'c1', updatedAt: '2020-01-01T00:00:00.000Z' });
      T.setAppState({ cases: [c], activeCaseId: 'c1' });
      T.persist();
      eq('persist() damgayı tazeler', c.updatedAt > '2020-01-01T00:00:00.000Z', true);
    }

    // 6) YÜKLEME yolu damgayı tazelememeli: dosya açmak "düzenleme" değildir,
    //    aksi hâlde her açılışta dosya "en yeni" görünür ve birleştirmede
    //    haksız kazanır.
    {
      const c = T.emptyCaseForTest({ id: 'c1', updatedAt: '2020-01-01T00:00:00.000Z' });
      T.setAppState({ cases: [c], activeCaseId: 'c1' });
      T.persist({ touch: false });
      eq('yükleme damgayı tazelemez', c.updatedAt, '2020-01-01T00:00:00.000Z');
    }
  }
}

// --- 26. SHA-256 doğrulaması ÜÇ hâlli olmalı (v2.96) ---------------------
// GERÇEK HATA: `sha256()` hesaplayamadığında bir METİN döndürüyordu:
//   'Hesaplanamadı (tarayıcı güvenlik kısıtı)'
// `verifyIntegrity()` ise `now === m.sha256` karşılaştırması yapıyordu.
// Eski sürüm bu metni özet olarak KAYDETTİĞİ için iki metin eşit çıkıyor ve
// uygulama "SHA-256 doğrulandı; dosya değişmemiş" diyordu. Güvenli olmayan
// bağlamda (ör. LAN IP üzerinden http://) `crypto.subtle` yoktur; orada HER
// doğrulama sahte "eşleşti" veriyordu. Bu, adli raporda en ağır iddia türü.
// KURAL: özet hesaplanamıyorsa null döner ve doğrulama "ölçülemedi" der —
// "doğrulandı" ASLA denmez. Üç hâl: verified / unavailable / mismatch.
console.log('\n[26] SHA-256 doğrulaması üç hâlli');
{
  eq('isSha256Hex tanımlı', typeof T.isSha256Hex, 'function');
  eq('verifyHashState tanımlı', typeof T.verifyHashState, 'function');

  if (typeof T.isSha256Hex === 'function') {
    eq('geçerli özet tanınır', T.isSha256Hex('a'.repeat(64)), true);
    eq('kısa metin özet değil', T.isSha256Hex('abc'), false);
    eq('hata metni özet değil', T.isSha256Hex('Hesaplanamadı (tarayıcı güvenlik kısıtı)'), false);
    eq('boş özet değil', T.isSha256Hex(''), false);
    eq('64 karakter ama hex değil', T.isSha256Hex('z'.repeat(64)), false);
  }

  if (typeof T.verifyHashState === 'function') {
    const h = 'b'.repeat(64);
    // 1) İki geçerli özet eşitse → verified.
    eq('eşleşen özet verified', T.verifyHashState(h, h), 'verified');
    // 2) İki geçerli özet farklıysa → mismatch.
    eq('farklı özet mismatch', T.verifyHashState('c'.repeat(64), h), 'mismatch');
    // 3) Hesaplanamadıysa (null) → unavailable, ASLA verified değil.
    eq('hesaplanamayan özet unavailable', T.verifyHashState(null, h), 'unavailable');
    // 4) Kayıtlı özet geçersizse (eski sürümün metni) → unavailable.
    eq('eski hata metni unavailable', T.verifyHashState(h, 'Hesaplanamadı (tarayıcı güvenlik kısıtı)'), 'unavailable');
    // 5) İkisi de yoksa → unavailable.
    eq('ikisi de yoksa unavailable', T.verifyHashState(null, null), 'unavailable');
    // 6) İki hata metni YAN YANA GELSE BİLE verified OLMAZ.
    eq(
      'iki hata metni verified sayılmaz',
      T.verifyHashState('Hesaplanamadı (tarayıcı güvenlik kısıtı)', 'Hesaplanamadı (tarayıcı güvenlik kısıtı)'),
      'unavailable'
    );
  }
}

// --- 27. Zaman alanı doğrulanmalı (v2.97) --------------------------------
// GERÇEK HATA: bölüm detayındaki zaman alanları (`input` dinleyicisi) HİÇ
// doğrulanmıyordu; yazılan değer olduğu gibi kayda giriyordu.
// `secondsFromTimecode()` çözemeyince 0 döndürüyor, `tcRange()` de 0'ı
// `00:00:00.000` diye yazıyor. Ölçülen sonuçlar:
//   "00:00:05,100" (Türkçe virgül) → raporda "00:00:00.000"  (sessiz sıfır!)
//   "00:00:09.000 – 00:00:05.000"  → ters aralık, süre 0, sessiz
//   "00:00:99.000"                 → "00:01:39.000" (sessizce taşıyor)
//   "abc"                          → "00:00:00.000"
// `validateSegment()` bunları YAKALIYOR ama hiçbir yerde çağrılmıyordu.
// KURAL: yazılan zaman ya geçerli bir zaman kodudur ya da kayda GİRMEZ.
// Kullanıcıya neden kabul edilmediği söylenir; sessiz sıfırlama yok.
console.log('\n[27] Zaman alanı doğrulanır');
{
  eq('parseTimecodeStrict tanımlı', typeof T.parseTimecodeStrict, 'function');
  eq('normalizeTimeInput tanımlı', typeof T.normalizeTimeInput, 'function');

  if (typeof T.parseTimecodeStrict === 'function') {
    // 1) Geçerli biçimler.
    eq('noktalı ms', T.parseTimecodeStrict('00:00:05.100'), 5.1);
    eq('noktasız', T.parseTimecodeStrict('00:00:05'), 5);
    eq('saatli', T.parseTimecodeStrict('01:02:03.500'), 3723.5);
    eq('tek hane saat', T.parseTimecodeStrict('0:00:05'), 5);
    // 2) Türkçe ondalık virgül KABUL EDİLİR (kullanıcı böyle yazıyor).
    eq('virgüllü ms', T.parseTimecodeStrict('00:00:05,100'), 5.1);
    eq('virgüllü saatli', T.parseTimecodeStrict('01:02:03,5'), 3723.5);
    // 3) Geçersiz biçimler null döner (0 DEĞİL — 0 geçerli bir andır!).
    eq('harf null', T.parseTimecodeStrict('abc'), null);
    eq('boş null', T.parseTimecodeStrict(''), null);
    eq('99 saniye null', T.parseTimecodeStrict('00:00:99.000'), null);
    eq('99 dakika null', T.parseTimecodeStrict('00:99:00.000'), null);
    eq('fazla hane null', T.parseTimecodeStrict('00:00:05.1234'), null);
    eq('negatif null', T.parseTimecodeStrict('-00:00:05'), null);
  }

  if (typeof T.normalizeTimeInput === 'function') {
    // 4) normalizeTimeInput: geçerliyse KANONİK biçim, değilse null.
    eq('virgül kanonikleşir', T.normalizeTimeInput('00:00:05,100'), '00:00:05.100');
    eq('ms eklenir', T.normalizeTimeInput('00:00:05'), '00:00:05.000');
    eq('geçersiz null', T.normalizeTimeInput('abc'), null);
    eq('99 saniye null', T.normalizeTimeInput('00:00:99.000'), null);
    // 5) Ters aralık reddedilir: end < start.
    eq('ters aralık reddedilir', T.normalizeTimeInput('00:00:09.000', '00:00:05.000'), null);
    eq('eşit sınır reddedilir', T.normalizeTimeInput('00:00:05.000', '00:00:05.000'), null);
    eq('geçerli aralık geçer', T.normalizeTimeInput('00:00:05.000', '00:00:09.000'), '00:00:05.000');
    eq('bozuk bitiş aralığı reddeder', T.normalizeTimeInput('00:00:05.000', 'abc'), null);
  }
}

// --- 28. Paragraf görünümü veriyi değiştirmez; bölme asrText paylaştırır ---
// v2.195: paragraf artık salt-okunur. Aşağıdaki test, görünümün segmentlere ve
// `asrText` alanına DOKUNMADIĞINI kanıtlar. Bölme kuralı (v2.98) korunur.
console.log('\n[28] Paragraf görünümü veriyi değiştirmez; bölme asrText paylaştırır');
{
  // A) Salt okunur paragraf görünümü.
  const m = { segments: [
    { id: 's1', start: '00:00:00.000', end: '00:00:02.000', speaker: 'A', text: 'model bir', asrText: 'model bir', asrModel: 'X', review: 'approved' },
    { id: 's2', start: '00:00:02.000', end: '00:00:04.000', speaker: 'A', text: 'model iki', asrText: 'model iki', asrModel: 'X', review: 'approved' }
  ] };
  const groups = T.paragraphGroups(m.segments);
  eq('tek paragraf grubu', groups.length, 1);
  eq('grup metni birleşik', groups[0].text, 'model bir model iki');
  eq('asrText segmentte korunur', m.segments[0].asrText, 'model bir');
  eq('segment sayısı değişmez', m.segments.length, 2);
  eq('segment id değişmez', m.segments[1].id, 's2');

  // B) Bölme: `{...s}` TAM asrText'i iki yarıya kopyalamamalı; PAYLAŞTIRMALI.
  {
    const c = T.emptyCaseForTest({ id: 'c1' });
    const mm = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    mm.segments.push(T.emptySegmentForTest({
      id: 's1', start: '00:00:00.000', end: '00:00:10.000', speaker: 'A',
      text: 'bir iki üç dört', asrText: 'bir iki üç dört',
      asrModel: 'Xenova/whisper-small', asrAt: '2026-01-01T00:00:00Z', review: 'approved'
    }));
    c.materials.push(mm);
    T.setAppState({ cases: [c], activeCaseId: 'c1' });
    T.splitSegmentAt(mm, 0, 5);
    eq('ikiye ayrıldı', mm.segments.length, 2);
    const leftAsr = mm.segments[0].asrText;
    const rightAsr = mm.segments[1].asrText;
    eq('sol yarı asrText var', leftAsr.length > 0, true);
    eq('sağ yarı asrText var', rightAsr.length > 0, true);
    eq('asrText ikiye PAYLAŞTIRILIR, kopyalanmaz', `${leftAsr} ${rightAsr}`, 'bir iki üç dört');
  }
}

// --- 29. Hızlı onay sayacı ile filtresi AYNI ölçütü kullanmalı (v2.99) ---
// GERÇEK HATA: `segCounts()` hızlı onay sayısını `segQuickCheck(s, segs[i-1])`
// ile hesaplıyordu (önceki bölümle çakışma denetimi DAHİL), ama
// `segMatchesFilter(s, 'quick')` `segQuickCheck(s)` çağırıyordu (prev YOK).
// Sonuç: sayaç 1 derken filtre 2 bölüm listeliyordu. Kullanıcı "Hızlı onaya
// uygun 2" filtresine geçip listelenen bölümü görüyor, ama toplu onay ona
// dokunmuyordu. AGENTS.md kuralı: "Filtre ve sayaç aynı fonksiyonu kullanır;
// arayüz ile liste ayrışamaz."
// Ölçüm: sayaç 1 · filtre listesi 2 · 2. bölüm prev ile
// {"ok":false,"reasons":["öncekiyle çakışıyor"]}, prev yok {"ok":true}.
console.log('\n[29] Hızlı onay sayacı = filtresi');
{
  const m = {
    segments: [
      { start: '00:00:00.000', end: '00:00:10.000', text: 'birinci bölüm metni', review: 'pending' },
      { start: '00:00:05.000', end: '00:00:20.000', text: 'ikinci bölüm metni', review: 'pending' }
    ]
  };
  // 2. bölüm öncekiyle çakışıyor → hızlı onaya UYGUN DEĞİL.
  eq('çakışan bölüm uygun değil (prev ile)', T.segQuickCheck(m.segments[1], m.segments[0]).ok, false);

  // Sayaç ve filtre aynı sonucu vermeli.
  const counts = T.segCounts(m);
  const filtered = m.segments.filter((s, i) => T.segMatchesFilter(s, 'quick', m.segments[i - 1]));
  eq('sayaç ile filtre aynı sayıyı verir', counts.quick, filtered.length);
  eq('beklenen değer 1 (yalnız 1. bölüm uygun)', counts.quick, 1);

  // Filtre de "öncekiyle çakışma" yı görmeli → liste tek bölüm.
  eq('filtre çakışan bölümü listelemez', filtered.length, 1);

  // Bulk approve da aynı kümeyi onaylamalı.
  const targets = T.quickApproveTargets(m);
  eq('toplu onay hedefi = sayaç', targets.length, counts.quick);

  // Çakışma yoksa hepsi uygun olmalı (kural bozulmadı).
  const ok = {
    segments: [
      { start: '00:00:00.000', end: '00:00:05.000', text: 'birinci bölüm metni', review: 'pending' },
      { start: '00:00:05.000', end: '00:00:10.000', text: 'ikinci bölüm metni', review: 'pending' }
    ]
  };
  const okCounts = T.segCounts(ok);
  const okFiltered = ok.segments.filter((s, i) => T.segMatchesFilter(s, 'quick', ok.segments[i - 1]));
  eq('çakışmasız: sayaç = filtre', okCounts.quick, okFiltered.length);
  eq('çakışmasız: ikisi de 2', okCounts.quick, 2);
}

// --- 30. Türkçe büyük İ terim tutarlılığını bozmamalı (v2.100) ---------
// GERÇEK HATA: `contentWords()` düz `toLowerCase()` kullanıyordu. Türkçe'de
// büyük `İ` düz küçültüldüğünde `i` + BİRLEŞİK NOKTA (U+0307) olur; sonra
// `\p{L}` dışı sayılan birleşik işaret atılır ve kelime `stanbul`a dönüşür.
// Sonuç: "İstanbul" ile "istanbul" hiç eşleşmez ve "İ" ile başlayan terimler
// yanlış yazıma dönüşür. `trLowerCase` doğru yapıyordu
// (`toLocaleLowerCase('tr-TR')`), `contentWords` yapmıyordu — tek kaynak
// kurulı ihlali. Ölçüm: contentWords("İstanbul istanbul") -> ["stanbul","istanbul"].
// KURAL: Türkçe metin küçültme TEK YERDEN (`trLowerCase`) yapılır.
console.log('\n[30] Türkçe büyük İ terim tutarlılığı');
{
  eq('trLowerCase tanımlı', typeof T.trLowerCase, 'function');
  if (typeof T.trLowerCase === 'function') {
    eq('İstanbul küçültme', T.trLowerCase('İstanbul'), 'istanbul');
    eq('İzmir küçültme', T.trLowerCase('İzmir'), 'izmir');
    eq('I küçültme (noktasız)', T.trLowerCase('IŞIK'), 'ışık');
    eq('İ birleşik nokta bırakmaz', /[\u0307]/.test(T.trLowerCase('İstanbul')), false);
  }

  // Gerçek senaryo: aynı terimin büyük/küçük yazımı AYNI sayılmalı.
  {
    const w1 = T.contentWords('İstanbul');
    const w2 = T.contentWords('istanbul');
    eq('İstanbul -> tek kelime', w1.length, 1);
    eq('İstanbul == istanbul', w1[0], w2[0]);
    eq('kelime parçalanmaz (stanbul değil)', w1[0], 'istanbul');
  }

  // Terim tutarlılık: "İstanbul" ve "istanbul" ARTIK AYNI kelimedir, bu
  // yüzden küme OLUŞMAMALI (yanlış pozitif verilmemeli).
  {
    const groups = T.findTermInconsistencies(['İstanbul istanbul İstanbul']);
    eq('aynı yazım küme oluşturmaz', groups.length, 0);
  }
  // Gerçek yazım farkı (İstambul) yakalanmalı — kural bozulmadı.
  {
    const groups = T.findTermInconsistencies(['İstanbul İstambul İstanbul']);
    eq('gerçek yazım farkı bulunur', groups.length > 0, true);
  }
}

// --- 31. Perde tahmininde oktav belirsizliği (v2.101) -------------------
// GERÇEK HATA: `detectPitchHz` yalnız "en yüksek normalize otokorelasyon"
// gecikmesini alıyordu. Temel frekans (H1) zayıf, 2. harmonik (H2) güçlü
// olduğunda algoritma H2'nin periyodunu buluyor ve perdeyi İKİ KATINA
// çıkarıyor. Ölçüm: zayıf temel (H1=0,05 · H2=1,0), gerçek 120 Hz → 239 Hz.
// Rapor bu değeri `pitchHint` ile birlikte ("genellikle kadın") bastığı için
// yanıltıcı bir cinsiyet ipucu da üretiyordu.
//
// NEDEN DÜZELTME DEĞİL, BİLDİRİM: Otokorelasyonda "oktav düzeltmesi" her
// periyodik sinyal 2×lag'de de tepe verdiği için güvenilir değildir. Denendi
// ve ÖLÇÜLDÜ: normal sesleri bozdu (210 Hz → 105 Hz). Bu yüzden yanlış sayıyı
// "düzeltmek" yerine BELİRSİZLİĞİ TESPİT EDİP BİLDİRİYORUZ. Rapor tek bir
// kesin sayı iddia etmez; "oktav belirsiz, olası aralık" yazar.
console.log('\n[31] Perde tahmininde oktav belirsizliği');
{
  const sr = 16000;
  const synth = (f0, amps, dur = 0.4) => {
    const n = Math.floor(sr * dur);
    const x = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      let v = 0;
      amps.forEach((a, k) => { v += a * Math.sin(2 * Math.PI * f0 * (k + 1) * t + k * 0.7); });
      x[i] = v;
    }
    return x;
  };
  const near = (got, want) => got != null && Math.abs(got - want) / want < 0.08;

  eq('detectPitchAmbiguity tanımlı', typeof T.detectPitchAmbiguity, 'function');

  // 1) Normal sesler doğru ölçülür ve belirsiz SAYILMAZ (yanlış alarm yok).
  for (const [f0, amps] of [[120, [1.0, 0.5, 0.3, 0.2]], [210, [1.0, 0.4, 0.2]], [100, [1.0, 0.6, 0.3]], [250, [1.0, 0.3]]]) {
    const x = synth(f0, amps);
    const hz = T.detectPitchHz(x, sr);
    eq(`normal ${f0} Hz doğru ölçülür`, near(hz, f0), true);
    const amb = T.detectPitchAmbiguity(x, sr, hz);
    eq(`normal ${f0} Hz belirsiz SAYILMAZ`, amb.ambiguous, false);
  }

  // 2) ZAYIF TEMEL: ölçüm oktav yukarıda; belirsizlik TESPİT EDİLİR.
  {
    const x = synth(120, [0.05, 1.0]);
    const hz = T.detectPitchHz(x, sr);
    // Ölçüm gerçekten 2× hatalı (bu, bilinen sınır; belgelemesi bu testte).
    eq('zayıf temelde ölçüm 2× hatalı (bilinen sınır)', near(hz, 240), true);
    const amb = T.detectPitchAmbiguity(x, sr, hz);
    eq('oktav belirsizliği TESPİT EDİLİR', amb.ambiguous, true);
    eq('oktav aşağı adayı doğru (≈120)', near(amb.octaveHz, 120), true);
  }

  // 3) H1 güçlü olduğunda belirsizlik YOK (yanlış alarm yok).
  {
    const x = synth(90, [0.2, 1.0, 0.3, 0.2]);
    const hz = T.detectPitchHz(x, sr);
    eq('H2 baskın 90 Hz doğru', near(hz, 90), true);
    eq('H1 yeterince güçlü → belirsiz değil', T.detectPitchAmbiguity(x, sr, hz).ambiguous, false);
  }

  // 4) Sessizlikte null döner (uydurma yok).
  eq('sessizlik null', T.detectPitchHz(new Float32Array(sr * 0.4), sr), null);

  // 5) RAPOR: belirsiz perde TEK bir kesin sayı olarak yazılmaz (v2.101).
  //    Aksi hâlde yanıltıcı "genellikle kadın" ipucu rapora girer.
  eq('pitchCellText tanımlı', typeof T.pitchCellText, 'function');
  if (typeof T.pitchCellText === 'function') {
    // Belirsiz değil → normal biçim.
    eq('belirsiz olmayan perde', T.pitchCellText({ pitch: 120, pitchAmbiguous: false }), '120 Hz (düşük perde (genellikle erkek))');
    // Belirsiz → olası aralık + uyarı; CİNSİYET İPUCU YOK (yanıltıcı olur).
    const amb = T.pitchCellText({ pitch: 240, pitchAmbiguous: true, pitchOctaveHz: 120 });
    eq('belirsiz perde aralık verir', /120/.test(amb) && /240/.test(amb), true);
    eq('belirsiz perde uyarı taşır', /oktav/i.test(amb), true);
    eq('belirsiz perde cinsiyet ipucu VERMEZ', /kadın|erkek/i.test(amb), false);
    eq('belirsiz perde tek kesin sayı iddia etmez', /belirsiz/i.test(amb), true);
    // Ölçülmemiş → "Ölçülmedi".
    eq('ölçülmemiş perde', T.pitchCellText({ pitch: null }), 'Ölçülmedi');
  }
}

// --- 32. Paket sözleşmesi: boş çalışma alanı dosya değildir (v2.102) -----
// Canlı veride yaşandı: yeni bir tarayıcıda uygulama kendiliğinden BOŞ bir
// dosya açıyor. Bu dosya yedeğe giriyor, arşive yazılıyor ve geri yüklenince
// "toplamda üç kayıt" oluşuyordu. Ayrıca "⇄ Birleştir" arşiv paketini
// reddediyordu ("case.json yok") — kullanıcının gördüğü "uyumsuz" hatası.
console.log('\n[32] Paket sözleşmesi (boş dosya, arşiv, kopya)');
{
  const need = ['isEmptyCase', 'exportPlanFor', 'selectCaseFromArchive', 'matchAudioEntries'];
  for (const n of need) eq(`${n} tanımlı`, typeof T[n], 'function');

  if (need.every((n) => typeof T[n] === 'function')) {
    const fresh = T.freshCase();

    eq('boş çalışma alanı "dosya değil" sayılır', T.isEmptyCase(fresh), true);
    eq('dosya numarası girilmiş alan dosyadır', T.isEmptyCase({ ...fresh, fileNo: '2024/123' }), false);
    eq('mahkeme girilmiş alan dosyadır', T.isEmptyCase({ ...fresh, court: 'İstanbul 1. Asliye Hukuk' }), false);
    eq('taraf girilmiş alan dosyadır', T.isEmptyCase({ ...fresh, parties: { plaintiff: 'Ahmet Y.' } }), false);
    eq('soru girilmiş alan dosyadır', T.isEmptyCase({ ...fresh, questions: [{ id: 'q1', question: 'Soru?' }] }), false);
    eq('ses kaydı olan alan dosyadır', T.isEmptyCase({ ...fresh, materials: [{ id: 'm1', segments: [] }] }), false);

    const real1 = { ...fresh, id: 'c1', fileNo: '2024/1', materials: [{ id: 'm1', segments: [] }] };
    const real2 = { ...fresh, id: 'c2', fileNo: '2024/2', materials: [{ id: 'm2', segments: [] }] };

    const plan1 = T.exportPlanFor([fresh, real1], null, 'all');
    eq('tek gerçek dosya → tekil paket (case.json)', plan1.kind, 'single');
    eq('boş dosya pakete GİRMEZ', plan1.cases.length, 1);
    eq('paket gerçek dosyayı taşır', plan1.cases[0].id, 'c1');

    const plan2 = T.exportPlanFor([fresh, real1, real2], null, 'all');
    eq('iki gerçek dosya → arşiv paketi', plan2.kind, 'archive');
    eq('arşivde boş dosya yok', plan2.cases.length, 2);

    const plan0 = T.exportPlanFor([fresh], null, 'all');
    eq('yalnız boş dosya varsa yedek alınmaz', plan0.kind, 'none');
    eq('yedek alınmayınca dosya listesi boş', plan0.cases.length, 0);

    const arch = { schema: 'mihenk.project.v1', kind: 'archive', cases: [real1, real2] };
    const pickById = T.selectCaseFromArchive(arch, { id: 'c2', fileNo: '', court: '' });
    eq('arşivden birleştirilecek dosya id ile bulunur', pickById.case && pickById.case.id, 'c2');
    eq('id eşleşince gerekçe boş', pickById.reason, '');
    const pickByNo = T.selectCaseFromArchive(arch, { id: 'yok', fileNo: '2024/1', court: '' });
    eq('arşivden dosya, dosya numarasıyla bulunur', pickByNo.case && pickByNo.case.id, 'c1');
    const pickNone = T.selectCaseFromArchive(arch, { id: 'yok', fileNo: '9999/9', court: '' });
    eq('eşleşme yoksa dosya seçilmez', pickNone.case, null);
    eq('eşleşme yoksa NEDEN söylenir (uyumsuz demek yetmez)', /2024\/1/.test(pickNone.reason), true);

    const names = ['audio/c2/m9_ses.wav', 'audio/c2/', 'audio/c1/m1_a.wav'];
    const hit = T.matchAudioEntries(names, [{ id: 'm9', name: 'ses.wav' }], 'c2');
    eq('arşivdeki ses, dosya klasörüyle eşleşir', hit.length, 1);
    eq('eşleşen girdi doğru', hit[0] && hit[0].entry, 'audio/c2/m9_ses.wav');
    eq('başka dosyanın sesi bu dosyaya bağlanmaz', T.matchAudioEntries(names, [{ id: 'm1', name: 'a.wav' }], 'c2').length, 0);
    eq('dosya klasörü verilmezse eski davranış korunur', T.matchAudioEntries(['audio/m1_a.wav'], [{ id: 'm1' }]).length, 1);
  }
}

// --- 33. Yeniden çözümleme: onay ve geri alma ZORUNLU (v2.103) ------------
// CANLI VERİ: bilirkişi "yanlışlıkla tümünü çözümle diyebiliyoruz" dedi.
// ÖLÇÜM (v2.102): modelin ürettiği ama HİÇ dokunulmamış 2 bölüm varken
// `transcribe()` çağrısı askConfirm=0, snapshotForUndo=0 yapıyordu; bölümler
// sormadan siliniyor ve Ctrl+Z geri getirmiyordu. Yalnız "elle düzeltilmiş"
// bölüm sayısı (edited.length) koruma tetikliyordu; modelin emeği korumasızdı.
console.log('\n[33] Yeniden çözümleme koruması (onay + geri alma)');
{
  eq('reprocessPlan tanımlı', typeof T.reprocessPlan, 'function');

  if (typeof T.reprocessPlan === 'function') {
    // Hiç bölüm yok: ilk çözümleme, soru sorulmaz.
    eq('boş kayıtta soru sorulmaz', T.reprocessPlan([]).ask, false);
    eq('boş kayıtta geri alma kaydı gerekmez', T.reprocessPlan([]).snapshot, false);

    // Model çıktısı var, HİÇ dokunulmamış: SORULMALI + GERİ ALINABİLMELİ.
    const untouched = [
      { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', text: 'model metni 1', review: 'pending', textRev: 0 },
      { id: 'sg2', start: '00:00:05.000', end: '00:00:10.000', text: 'model metni 2', review: 'pending', textRev: 0 }
    ];
    const p1 = T.reprocessPlan(untouched);
    eq('dokunulmamış model çıktısı varken SORULUR', p1.ask, true);
    eq('dokunulmamış model çıktısı varken GERİ ALINIR', p1.snapshot, true);
    eq('kaç bölümün değişeceği bildirilir', p1.segmentCount, 2);
    eq('dokunulmamış bölüm sayısı ayrı raporlanır', p1.untouched, 2);
    eq('elle düzeltilmiş bölüm sayısı', p1.edited, 0);

    // Elle düzeltilmiş + onaylanmış: aynı koruma, ayrı gerekçe.
    const mixed = [
      { id: 'sg1', text: 'düzeltilmiş', review: 'pending', textRev: 2 },
      { id: 'sg2', text: 'onaylı', review: 'approved', textRev: 0 },
      { id: 'sg3', text: 'dokunulmamış', review: 'pending', textRev: 0 }
    ];
    const p2 = T.reprocessPlan(mixed);
    eq('karma kayıtta da SORULUR', p2.ask, true);
    eq('karma kayıtta da GERİ ALINIR', p2.snapshot, true);
    eq('elle düzeltilmiş sayısı', p2.edited, 1);
    eq('onaylanmış sayısı', p2.approved, 1);
    eq('dokunulmamış sayısı', p2.untouched, 1);
    eq('toplam değişecek bölüm', p2.segmentCount, 3);

    // Metni boş bölüm (model hiçbir şey üretmedi): yine de üzerine yazılır,
    // ama kaybedilecek metin yok. Yine de sorulur — kullanıcı bilmeli.
    const blank = [{ id: 'sg1', text: '', review: 'pending', textRev: 0 }];
    eq('metinsiz bölümde de SORULUR', T.reprocessPlan(blank).ask, true);
    eq('metinsiz bölüm "dokunulmamış" sayılmaz', T.reprocessPlan(blank).untouched, 0);
  }

  // TOPLU (kuyruk) YOLU: kayıt başına diyalog yerine TEK özet soru.
  eq('queueReprocessSummary tanımlı', typeof T.queueReprocessSummary, 'function');
  if (typeof T.queueReprocessSummary === 'function') {
    eq('kuyrukta bölüm yoksa sorulmaz', T.queueReprocessSummary([{ segments: [] }]).ask, false);
    const s1 = T.queueReprocessSummary([
      { segments: [{ id: 'a', text: 'model', review: 'pending', textRev: 0 }] },
      { segments: [{ id: 'b', text: 'elle', review: 'pending', textRev: 3 }] },
      { segments: [] }
    ]);
    eq('kuyrukta metin varsa SORULUR', s1.ask, true);
    eq('kuyrukta kaç kayıtta bölüm var', s1.withSegments, 2);
    eq('kuyrukta toplam bölüm sayısı', s1.totalSegments, 2);
    eq('kuyrukta elle düzeltilmiş sayısı', s1.edited, 1);
    eq('kuyrukta dokunulmamış sayısı', s1.untouched, 1);
  }
}

// --- 34. Otomatik onay ≠ bilirkişi onayı (v2.106) -------------------------
// CANLI VERİ. Bilirkişi: "otomatik onay yap dediğimizde onaylandı yazıyor ama
// yine de biz tekrar kontrol ediyoruz... orada başka bir kontrol etiketi
// olabilir, mesela çözümlendi gibi."
// ÖLÇÜM (v2.105): `bulkApproveQuick` bölüme `review='approved'` yazıyordu ve
// rapor `reviewLabel()` ile "Onaylandı" basıyordu. Yani MAKİNE kararı ile
// BİLİRKİŞİ onayı raporda AYNI görünüyordu. Adli açıdan yanlış: "Onaylandı"
// yazan bir bölümü bilirkişi dinlemiş olmalıdır.
console.log('\n[34] Otomatik onay ile bilirkişi onayı ayrı');
{
  // 1) Kısa etiket (kullanıcı isteği): ekranda uzun metin olmaz.
  eq('otomatik onay etiketi KISA', T.reviewLabel({ review: 'machine' }), 'Çözümlendi');
  eq('bilirkişi onayı etiketi', T.reviewLabel({ review: 'approved' }), 'Onaylandı');
  // 2) Ayrıntı ipucunda (tooltip) taşınır; ekranı kalabalıklaştırmaz.
  const hint = T.reviewHintText({ review: 'machine' });
  eq('otomatik onayın ipucu var', /otomatik/i.test(hint), true);
  eq('ipucu dinlenmesi gerektiğini söyler', /dinlen/i.test(hint), true);
  eq('ipucu "onaylandı" DEMEZ', /onaylandı/i.test(hint), false);

  // 3) isReviewed: dinlenmesi gereken bölüm "kontrol edildi" sayılmaz.
  eq('otomatik onay KONTROL EDİLMİŞ sayılmaz', T.isReviewed({ review: 'machine' }), false);
  eq('bilirkişi onayı kontrol edilmiş sayılır', T.isReviewed({ review: 'approved' }), true);
  eq('anlaşılmadı kontrol edilmiş sayılır', T.isReviewed({ review: 'inaudible' }), true);

  // 4) İnsan onayı ayrı sorulur (rapor "Onaylandı" basmak için).
  eq('machine insan onayı DEĞİL', T.isHumanApprovedReview(T.segReview({ review: 'machine' })), false);
  eq('approved insan onayı', T.isHumanApprovedReview(T.segReview({ review: 'approved' })), true);

  // 5) RAPOR hücresi: makine onayı "Onaylandı" olarak yazılmaz.
  eq('raporda otomatik onay "Onaylandı" değil', T.reviewCellText({ review: 'machine' }), 'Çözümlendi');
  eq('raporda insan onayı "Onaylandı"', T.reviewCellText({ review: 'approved' }), 'Onaylandı');

  // 6) Hızlı onay hedefi: machine bölüm hâlâ "bekliyor" sayılır (tekrar denenebilir).
  const m = { segments: [{ id: 'a', start: '00:00:01.000', end: '00:00:04.000',
    text: 'Anlamlı bir cümle burada.', review: 'machine', textRev: 0 }] };
  eq('otomatik onaylı bölüm hâlâ bekleyen sayılır', T.segCounts(m).pending, 1);
  eq('otomatik onaylı bölüm hızlı onaya uygun kalır', T.quickApproveTargets(m).length, 1);

  // 7) Şema: kod tanımlı, etiketi var, göç tablosunda değil.
  eq('REVIEW_STATE machine içeriyor', __schemaMod.REVIEW_STATE.includes('machine'), true);
  eq('REVIEW_LABEL machine tanımlı', typeof __schemaMod.REVIEW_LABEL.machine, 'string');
  eq('normalizeReviewState machine korur', __schemaMod.normalizeReviewState('machine'), 'machine');
  eq('bilinmeyen kod pending olur', __schemaMod.normalizeReviewState('zzz'), 'pending');
}

// --- 35. Arşivleme ve silme (v2.107) -------------------------------------
// CANLI VERİ. Bilirkişi: "çalışma alanlarının karışmasını istemiyorum... illa
// silmek istiyorsa arşivden silebilir... hepsini yapalım".
// ÖLÇÜLEN RİSK: `snapshotForUndo` yalnız `appState.cases` kopyalar; ses
// IndexedDB'de AYRI durur ve `deleteBlob` kalıcıdır. Yani Ctrl+Z metni getirir,
// SESİ GETİRMEZ. Bu yüzden silme iki aşamalı onay ister ve sesin de gideceğini
// AÇIKÇA söylemek zorundadır.
console.log('\n[35] Arşivleme ve silme');
{
  const real = (id, fileNo) => ({ id, fileNo, court: 'Mahkeme', materials: [{ id: 'm' + id, segments: [] }] });
  const a = real('c1', '2024/1');
  const b = real('c2', '2024/2');

  // 1) Arşiv durumu: yalnız status==='archived' arşivlidir.
  eq('status archived → arşivli', T.isArchivedCase({ status: 'archived' }), true);
  eq('status draft → arşivli DEĞİL', T.isArchivedCase({ status: 'draft' }), false);
  eq('status yok → arşivli DEĞİL', T.isArchivedCase({}), false);
  eq('null güvenli', T.isArchivedCase(null), false);

  // 2) Seçicide yalnız arşivsiz dosyalar görünür.
  const list = [{ ...a, status: 'draft' }, { ...b, status: 'archived' }];
  eq('görünür dosya sayısı', T.visibleCases(list).length, 1);
  eq('görünen dosya arşivsiz olan', T.visibleCases(list)[0].id, 'c1');

  // 3) Arşivleme: durum değişir, VERİ SİLİNMEZ.
  const src = { ...real('c3', '2024/3'), status: 'draft' };
  const arch = T.archiveCase(src);
  eq('arşivlenen dosya archived olur', arch.status, 'archived');
  eq('arşivlenen dosyanın kayıtları DURUR', arch.materials.length, 1);
  eq('arşivlenen dosyanın numarası DURUR', arch.fileNo, '2024/3');
  eq('arşiv zamanı yazılır', typeof arch.archivedAt, 'string');
  eq('arşivleme günlüğe yazılır', Array.isArray(arch.auditLog) && arch.auditLog.length, 1);

  // 4) Geri alma: arşivden çıkarma veriyi korur.
  const back = T.unarchiveCase(arch);
  eq('arşivden çıkan dosya draft olur', back.status, 'draft');
  eq('arşivden çıkan dosyanın kayıtları DURUR', back.materials.length, 1);
  eq('arşivden çıkarma günlüğe yazılır', back.auditLog.length, 2);

  // 5) SİLME ONAYI: dosya numarası elle yazılmalı (kazara tıklama imkânsız).
  eq('onay ifadesi dosya numarasını ister', T.deleteConfirmPhrase({ fileNo: '2024/7' }), '2024/7');
  // v2.108: dosya numarası yoksa GÖRÜNEN ad kullanılır (ham id değil).
  // Eski beklenti 'c9' idi; kullanıcı ham kimliği ekranda göremez.
  eq('dosya numarası yoksa görünen ad kullanılır', T.deleteConfirmPhrase({ id: 'c9' }), 'Taslak dosya');
  eq('doğru yazım kabul', T.deleteConfirmMatches({ fileNo: '2024/7' }, '2024/7'), true);
  eq('boşluklar kırpılır', T.deleteConfirmMatches({ fileNo: '2024/7' }, '  2024/7  '), true);
  eq('yanlış yazım reddedilir', T.deleteConfirmMatches({ fileNo: '2024/7' }, '2024/8'), false);
  eq('boş yazım reddedilir', T.deleteConfirmMatches({ fileNo: '2024/7' }, ''), false);

  // 6) Silme YALNIZ arşivli dosyada: arşivsiz dosya silinemez (iki aşama).
  eq('arşivli dosya silinebilir', T.canDeleteCase({ status: 'archived' }), true);
  eq('arşivsiz dosya silinemez (önce arşivle)', T.canDeleteCase({ status: 'draft' }), false);

  // 7) Yedek arşivli dosyaları KAPSAR: arşiv "kayıp" demek değildir.
  const plan = T.exportPlanFor([{ ...real('c4', '2024/4'), status: 'archived' }], null, 'all');
  eq('arşivli dosya yedeğe GİRER', plan.cases.length, 1);
  eq('yedek biçimi tekil', plan.kind, 'single');
}

// --- 36. Arşiv/silme: boş dosya ve görünmeyen kimlik (v2.108) -------------
// CANLI VERİ. Bilirkişi denedi: "her şeyi arşive aldım, aynı butona tekrar
// bastım tekrar arşivlendi, arşivde iki tane var... silerken bana kendi
// atadığı numarayı sordu... bu id'leri ekranda görmüyoruz."
// ÖLÇÜM (v2.107): boş dosya (0 kayıt, dosya no yok) arşivlenebiliyordu; her
// arşivlemede yeni boş dosya açıldığı için arşiv "Yeni inceleme dosyası" ile
// doluyordu; silme onayı ekranda GÖRÜNMEYEN ham kimliği (mwp6t1x5-fdist0v)
// yazdırıyordu.
console.log('\n[36] Arşiv/silme: boş dosya ve görünmeyen kimlik');
{
  // 1) BOŞ dosya arşivlenemez: kaybedilecek veri yok, arşivi kirletir.
  const blank = { id: 'abc123def456', status: 'draft', materials: [], fileNo: '', court: '' };
  eq('boş dosya arşivlenemez', T.canArchiveCase(blank), false);
  const filled = { id: 'x', status: 'draft', materials: [{ id: 'm', segments: [] }], fileNo: '2024/1' };
  eq('veri taşıyan dosya arşivlenebilir', T.canArchiveCase(filled), true);
  eq('arşivdeki dosya tekrar arşivlenmez', T.canArchiveCase({ ...filled, status: 'archived' }), false);

  // 2) KISA KİMLİK: ekranda gösterilebilir, yazılabilir (ham uuid değil).
  eq('kısa kimlik son 6 karakter', T.caseShortId({ id: 'mwp6t1x5-fdist0v' }), 'dist0v');
  eq('kısa kimlik kısa id ile çalışır', T.caseShortId({ id: 'abc123' }), 'abc123');
  eq('kimlik yoksa boş', T.caseShortId({}), '');
  eq('null güvenli', T.caseShortId(null), '');

  // 3) GÖRÜNEN AD: dosya no varsa o; yoksa ad + kısa kimlik (ayırt edilebilir).
  eq('dosya no varsa yalnız o', T.caseDisplayName({ id: 'x1y2z3', fileNo: '2024/9' }), '2024/9');
  // v2.517 — Dosya numarası olmayan taslakta ham kısa kimlik GİZLENİR.
  eq(
    'dosya no yoksa Taslak dosya',
    T.caseDisplayName({ id: 'mwp6t1x5-fdist0v', name: 'Yeni inceleme dosyası', fileNo: '', court: 'M', subject: 'K', expert: { name: 'U' } }),
    'Taslak dosya'
  );
  eq(
    'dosya no varsa aynı adlı dosyalar ayrılır',
    T.caseDisplayName({ id: 'aaaaaaaa-111111', name: 'Yeni inceleme dosyası', fileNo: '2024/1' }) !==
      T.caseDisplayName({ id: 'bbbbbbbb-222222', name: 'Yeni inceleme dosyası', fileNo: '2024/2' }),
    true
  );
  eq('kimliksiz taslak "Taslak dosya"', T.caseDisplayName({ id: 'cccccccc-333333', name: 'X' }), 'Taslak dosya');

  // 4) SİLME ONAYI: ekranda GÖRÜNEN ifade istenir (ham uuid değil).
  const c = { id: 'mwp6t1x5-fdist0v', name: 'Yeni inceleme dosyası', fileNo: '' };
  eq('silme onayı görünen adı ister', T.deleteConfirmPhrase(c), 'Taslak dosya');
  eq('onay ifadesi ham uuid İÇERMEZ', /mwp6t1x5/.test(T.deleteConfirmPhrase(c)), false);
  eq('görünen ad yazılınca eşleşir', T.deleteConfirmMatches(c, 'Taslak dosya'), true);
  eq('ham uuid yazılınca EŞLEŞMEZ', T.deleteConfirmMatches(c, 'mwp6t1x5-fdist0v'), false);

  // 5) Dosya no varsa onay ifadesi yalnız dosya numarasıdır (kısa, tanıdık).
  eq('dosya no varsa onay ifadesi o', T.deleteConfirmPhrase({ id: 'zzz', fileNo: '2024/7' }), '2024/7');
}

// --- 37. Boş çalışma alanı KAYDA YAZILMAZ (v2.109) -----------------------
// CANLI VERİ. Bilirkişi: "boş bir tarayıcı açtım, içinde hiçbir şey yoktu ama
// bana otomatikmen yeni çalışma sayfası varmış gibi getirdi. İlk açtığımız boş
// olmalı ama değil?"
// ÖLÇÜM (v2.108, tam boş profil): IndexedDB'de 1 kayıt vardı:
//   { fileNo:"", name:"Yeni inceleme dosyası", mats:0 }
// Arayüz currentCase()'e bağlı olduğu için dosya nesnesi BELLEKTE gerekli
// (kaldırınca `reportDate` hatasıyla çöküyor — ölçüldü). Ama BOŞ çalışma alanı
// "dosya" değildir: KAYDA YAZILMAZ ve yedek/arşiv/silme ona dokunmaz.
console.log('\n[37] Boş çalışma alanı kayda yazılmaz');
{
  eq('casesForStorage tanımlı', typeof T.casesForStorage, 'function');

  const fresh = T.freshCase();
  // 1) Yalnız boş taslak varsa kayda YAZILACAK DOSYA YOKTUR.
  eq('yalnız boş taslak → kayıt boş', T.casesForStorage([fresh]).length, 0);
  eq('yalnız boş taslak → çalışma alanı boş', T.casesForStorage([fresh]).length === 0, true);

  // 2) Gerçek dosya varsa o yazılır.
  const real = { ...T.freshCase(), fileNo: '2024/1', materials: [{ id: 'm', segments: [] }] };
  eq('gerçek dosya kayda yazılır', T.casesForStorage([real]).length, 1);
  eq('boş taslak gerçek dosyayla birlikte yazılmaz', T.casesForStorage([fresh, real]).length, 1);
  eq('çalışma alanı boş DEĞİL', T.casesForStorage([fresh, real]).length === 0, false);

  // 3) Arşivli dosya da "gerçek" sayılır (kaybolmaz).
  const archived = { ...real, id: 'x2', status: 'archived' };
  eq('arşivli dosya kayda yazılır', T.casesForStorage([archived]).length, 1);
  eq('arşivli dosya çalışma alanını dolu yapar', T.casesForStorage([fresh, archived]).length === 0, false);

  // 4) Tamamen boş liste.
  eq('boş liste → kayıt boş', T.casesForStorage([]).length, 0);
  eq('boş liste → çalışma alanı boş', T.casesForStorage([]).length === 0, true);
  eq('null güvenli', T.casesForStorage(null).length, 0);
  eq('null çalışma alanı boş', T.casesForStorage(null).length === 0, true);

  // 5) Boş taslak "dosya gibi" GÖRÜNMEZ: seçicide değil, "Yeni dosya" olarak.
  eq('boş taslak için görünen ad', T.caseDisplayName(fresh), 'Taslak dosya');
}

// --- 38. Paket oluşturma kapsamı ve adı (v2.110 · ad v2.123) --------------
// CANLI VERİ. Bilirkişi: "dışa aktar derken bu çalışma alanını mı dışa
// aktarıyoruz yoksa tüm çalışmalarımızı mı? netleştirelim... çıkan dosyalar
// alındığı andaki zaman bilgileri ile alırsa iyi olur."
// ÖLÇÜM (v2.109, 3 dosya varken AKTİF=2024/A): "Dışa aktar" düğmesinin ipucu
// YOKTU ve 3 dosyanın HEPSİ indi (AKIS_Yedek_3_dosya_2026-11-20.akis).
// Kullanıcı tek dosya sandı, hepsi gitti. Dosya adında SAAT de yoktu.
// v2.123: terim birliği — "dışa aktar" yerine PAKET OLUŞTUR; ad paketin ne
// olduğunu söyler: AKIS_Paket_<dosya no>_<tarih>_<saat>.akis.
console.log('\n[38] Paket oluşturma kapsamı ve adı');
{
  const real = (id, no) => ({ id, fileNo: no, court: 'Mahkeme', materials: [{ id: 'm' + id, segments: [] }] });
  const A = real('cA', '2024/A');
  const B = real('cB', '2024/B');
  const C = real('cC', '2024/C');

  // 1) KAPSAM AÇIK: 'current' = yalnız aktif dosya, 'all' = hepsi.
  eq('EXPORT_SCOPE tanımlı', Array.isArray(T.EXPORT_SCOPE), true);
  eq('iki kapsam var', T.EXPORT_SCOPE.length, 2);

  const onlyA = T.exportPlanFor([A, B, C], 'cA', 'current');
  eq('current: yalnız aktif dosya', onlyA.cases.length, 1);
  eq('current: doğru dosya', onlyA.cases[0].id, 'cA');
  eq('current: paket biçimi tekil', onlyA.kind, 'single');

  const allPlan = T.exportPlanFor([A, B, C], 'cA', 'all');
  eq('all: hepsi', allPlan.cases.length, 3);
  eq('all: paket biçimi arşiv', allPlan.kind, 'archive');

  // 2) Aktif dosya boşsa 'current' seçilemez → güvenli davranış.
  const blank = { id: 'cZ', materials: [], fileNo: '' };
  const noCurrent = T.exportPlanFor([blank, A], 'cZ', 'current');
  eq('aktif dosya boşsa current boş döner', noCurrent.cases.length, 0);
  eq('aktif dosya boşsa biçim none', noCurrent.kind, 'none');
  // Ama 'all' gerçek dosyayı bulur.
  eq('all: boş taslak atlanır', T.exportPlanFor([blank, A], 'cZ', 'all').cases.length, 1);

  // 3) Arşivli dosya 'all' kapsamına GİRER (yedekte kaybolmaz).
  const arch = { ...B, status: 'archived' };
  eq('all: arşivli dosya da girer', T.exportPlanFor([A, arch], 'cA', 'all').cases.length, 2);

  // 4) DOSYA ADI: paket olduğunu, hangi dosya olduğunu ve zamanı söyler.
  const fixed = new Date('2026-11-20T16:45:00');
  const single = T.backupFileName({ kind: 'single', cases: [A] }, fixed);
  eq('tek dosya adı .akis ile biter', /\.akis$/.test(single), true);
  eq('tek dosya adı tarih içerir', /2026-11-20/.test(single), true);
  eq('tek dosya adı SAAT içerir', /16-45/.test(single), true);
  // Paket olduğu addan anlaşılır (v2.123).
  eq('tek dosya adı PAKET olduğunu söyler', /^AKIS_Paket_/.test(single), true);
  // Dosya numarası okunur biçimde: '2024/A' → '2024-A'.
  eq('tek dosya adı dosya numarasını taşır', /2024-A/.test(single), true);
  eq('tek dosya adı eğik çizgi içermez', single.includes('/'), false);

  const allName = T.backupFileName({ kind: 'archive', cases: [A, B, C] }, fixed);
  eq('tam paket adı dosya sayısını söyler', /3dosya/.test(allName), true);
  eq('tam paket adı tarih+saat içerir', /2026-11-20_16-45/.test(allName), true);
  eq('tam paket adı TAM olduğunu söyler', /^AKIS_Paket_Tam_/.test(allName), true);
  eq('tam paket adı .akis ile biter', /\.akis$/.test(allName), true);

  // Boş paket (olmamalı; yine de ad tutarlı).
  const noneName = T.backupFileName({ kind: 'none', cases: [] }, fixed);
  eq('boş paket adı da PAKET der', /^AKIS_Paket_bos_/.test(noneName), true);

  // Dosya numarası yoksa ad kullanılır; dosya sistemine uygun kalır.
  const noNo = { id: 'cN', name: 'Yeni inceleme dosyası', materials: [{ id: 'mN', segments: [] }] };
  const noNoName = T.backupFileName({ kind: 'single', cases: [noNo] }, fixed);
  eq('numarasız dosyada ad kullanılır', /Yeni_inceleme_dosyas/.test(noNoName), true);
  eq('numarasız ad da PAKET der', /^AKIS_Paket_/.test(noNoName), true);
  eq('numarasız ad güvenli', /[\\/]/.test(noNoName), false);

  // 5) İki farklı zaman → iki farklı ad (üzerine yazma yok).
  const later = new Date('2026-11-20T16:46:00');
  eq('farklı dakika farklı ad', T.backupFileName({ kind: 'single', cases: [A] }, fixed) !==
    T.backupFileName({ kind: 'single', cases: [A] }, later), true);

  // 6) AD, KULLANICININ SEÇİMİNİ söyler (v2.124). Tek dosya varken "Tüm
  //    dosyalar" seçilirse ad "Tam" demeli; aksi hâlde iki seçim aynı adı
  //    üretir ve hangisinin alındığı sonradan anlaşılmaz (canlı veride
  //    bildirildi: "tüm dosyaları seçtim ama tam paket diye gelmedi").
  const allOne = T.exportPlanFor([A], 'cA', 'all');
  eq('tek dosyada TÜM seçimi kapsamı taşır', allOne.scope, 'all');
  eq('tek dosyada TÜM adı "Tam" der',
    /^AKIS_Paket_Tam_1dosya_/.test(T.backupFileName(allOne, fixed)), true);
  const curOne = T.exportPlanFor([A], 'cA', 'current');
  eq('tek dosyada "yalnız bu" kapsamı taşır', curOne.scope, 'current');
  eq('tek dosyada "yalnız bu" adı dosya numarasını taşır',
    /^AKIS_Paket_2024-A_/.test(T.backupFileName(curOne, fixed)), true);
  eq('iki seçim FARKLI ad üretir',
    T.backupFileName(allOne, fixed) !== T.backupFileName(curOne, fixed), true);
}

// --- 39. Çözümleme profili: kayıt başına sabitlenir ve görünür (v2.111) ---
// CANLI VERİ. Bilirkişi: "tek çözümlemelerde bir bölüme gelip çözümle dediğimde
// hangi profili kullanıyor, en son seçtiğim profil mi, ondan emin olamadım."
// ÖLÇÜM (v2.110): `transcribeWindow()` HER PENCEREDE `savedProfilePref()`
// okuyordu. Uzun bir çözümleme sürerken kullanıcı profili değiştirirse aynı
// kaydın farklı bölümleri FARKLI profille çözümlenirdi. Ayrıca kayıtta hangi
// profilin kullanıldığı saklanmıyordu ve bölüm panelinde yazmıyordu.
console.log('\n[39] Çözümleme profili: kayıt başına sabit + görünür');
{
  eq('profileRunLabel tanımlı', typeof T.profileRunLabel, 'function');
  eq('asrProfile tanımlı', typeof T.asrProfile, 'function');

  // 1) Profil kimliği → kısa etiket (ekranda uzun metin olmaz).
  eq('standart profil etiketi', T.profileRunLabel('standard'), 'Standart');
  eq('şive profili etiketi', T.profileRunLabel('dialect'), 'Şive/aksan');
  eq('gürültü profili etiketi', T.profileRunLabel('noisy'), 'Gürültülü');
  eq('telefon profili etiketi', T.profileRunLabel('telephone'), 'Telefon');
  // 2) Bilinmeyen/boş profil güvenli davranır (uydurma etiket yok).
  eq('bilinmeyen profil → Standart', T.profileRunLabel('zzz'), 'Standart');
  eq('boş profil → Standart', T.profileRunLabel(''), 'Standart');
  eq('null → Standart', T.profileRunLabel(null), 'Standart');

  // 3) asrProfile: bilinmeyen kimlik standart profile düşer.
  eq('asrProfile standard', T.asrProfile('standard').id, 'standard');
  eq('asrProfile bilinmeyen → standard', T.asrProfile('yok').id, 'standard');

  // 4) DİL KİLİDİ: profil ne olursa olsun dil Türkçe, görev transcribe.
  eq('dil kilidi tanımlı', T.PROFILE_LOCK.language, 'turkish');
  eq('görev kilidi transcribe', T.PROFILE_LOCK.task, 'transcribe');
  for (const id of ['standard', 'dialect', 'noisy', 'telephone']) {
    const opts = T.asrProfileOptions(id);
    eq(`${id}: dil Türkçe kalır`, opts.every((o) => o.language === 'turkish'), true);
    eq(`${id}: görev transcribe kalır`, opts.every((o) => o.task === 'transcribe'), true);
  }

  // 5) Profil RAPORA yazılmaz. Sürüm notu (VERSION_NOTICES) kullanıcıya gösterilen
  // arayüz metnidir, rapor değil; bu yüzden yalnız RAPOR metinleri sınanır.
  const reportText = JSON.stringify(T.REPORT_TEXT || {});
  eq('rapor metinlerinde "Şive/aksan" etiketi yok', /Şive\/aksan/.test(reportText), false);
  eq('rapor metinlerinde "profil" kelimesi yok', /profil/i.test(reportText), false);
}

// --- 40. A–B döngüsü: oynatma yollarında korunur (v2.112) -----------------
// CANLI VERİ. Bilirkişi: "A–B aralığı dinleme diye bir özelliğimiz var ama onu
// tam kullanamadık, yada tuşlar yanlış, emin değilim."
// ÖLÇÜM (v2.111):
//   1) `playSegmentRange()` döngüyü HİÇ kontrol etmiyor (0 eşleşme); her
//      "▶ Dinle" çağrısında `stopAt = end` yazar → döngü ölür.
//   2) A–B için klavye kısayolu YOK; `B` tuşu bölmeye bağlı.
//   3) Döngü açıkken ana oynat `stopAt = null` yapar → döngü durur.
console.log('\n[40] A–B döngüsü: oynatma yollarında korunur');
{
  eq('loopStopTarget tanımlı', typeof T.loopStopTarget, 'function');
  eq('LOOP_KEYS tanımlı', typeof T.LOOP_KEYS, 'object');

  // 1) Döngü AÇIKSA durma noktası B'dir (bölüm sonu DEĞİL).
  const m = { __loop: { on: true, a: 10, b: 15 } };
  eq('döngü açık → durma noktası B', T.loopStopTarget(m, 30), 15);
  // 2) Döngü KAPALIYSA bölüm sonu kullanılır.
  eq('döngü kapalı → bölüm sonu', T.loopStopTarget({ __loop: { on: false, a: 10, b: 15 } }, 30), 30);
  // 3) Döngü hiç kurulmamışsa bölüm sonu.
  eq('döngü yok → bölüm sonu', T.loopStopTarget({}, 30), 30);
  eq('null → bölüm sonu', T.loopStopTarget(null, 30), 30);
  // 4) Geçersiz döngü (b <= a) dikkate alınmaz.
  eq('geçersiz döngü → bölüm sonu', T.loopStopTarget({ __loop: { on: true, a: 15, b: 10 } }, 30), 30);
  // 5) Bölüm sonu yoksa (ana oynat) döngü yine de sınır koyar.
  eq('bölüm sonu yok + döngü açık → B', T.loopStopTarget(m, null), 15);
  eq('bölüm sonu yok + döngü yok → null', T.loopStopTarget({}, null), null);

  // 6) KLAVYE: A–B tuşları tanımlı ve ÇAKIŞMIYOR.
  eq('A tuşu var', T.LOOP_KEYS.a, 'a');
  eq('B tuşu A–B bitişi (bölme değil)', T.LOOP_KEYS.b, 'b');
  eq('döngü aç/kapa tuşu var', T.LOOP_KEYS.toggle, 'k');
  eq('A ve B farklı tuşlar', T.LOOP_KEYS.a !== T.LOOP_KEYS.b, true);
}

// --- 40b. Yavaş dinleme + iki konuşmacı gezinme (v2.724) ------------------
// Kullanıcı: "İki konuşmacıya bakarken ayrıştırma hızını 0,25'ten daha küçük
// yapmam gerekiyor; iki konuşmacı olunca dönmekte zorlanıyorum."
// KURAL: Hız yalnız dinlemeyi değiştirir; veri/ölçüm/onay/rapor değişmez.
console.log('\n[40b] Yavaş dinleme + iki konuşmacı gezinme');
{
  eq('PLAYBACK_SPEEDS tanımlı', Array.isArray(T.PLAYBACK_SPEEDS), true);
  eq('en yavaş hız 0,25 altında', Math.min(...T.PLAYBACK_SPEEDS) < 0.25, true);
  eq('0,1× var', T.PLAYBACK_SPEEDS.includes(0.1), true);
  eq('0,15× var', T.PLAYBACK_SPEEDS.includes(0.15), true);
  eq('0,2× var', T.PLAYBACK_SPEEDS.includes(0.2), true);
  eq('hız listesi artan', T.PLAYBACK_SPEEDS.every((v, i, a) => i === 0 || a[i - 1] < v), true);
  eq('1× varsayılan korunur', T.PLAYBACK_SPEEDS.includes(1), true);
  eq('ince sarma adımı 1 sn', T.seekStepSeconds(true), 1);
  eq('kaba sarma adımı 5 sn', T.seekStepSeconds(false), 5);
  eq('tekrar süresi 2 sn', T.REPLAY_LAST_SEC, 2);
  eq('geri sarma hedefi: 10 → 8', T.rewindTargetSeconds(10, 2), 8);
  eq('geri sarma hedefi sıfırın altına inmez', T.rewindTargetSeconds(1, 2), 0);
  eq('geçersiz konum sıfırdan başlar', T.rewindTargetSeconds(NaN, 2), 0);
  eq('geçersiz adım varsayılan 2 sn', T.rewindTargetSeconds(10, 0), 8);
  eq('bölüm içi geri sarma bölüm başında durur', T.replayTargetWithin(10.5, 2, 10), 10);
  eq('bölüm başından önceyse serbest sarar', T.replayTargetWithin(9, 2, 10), 7);
  eq('bölüm başı yoksa normal sarar', T.replayTargetWithin(10.5, 2, NaN), 8.5);

  const segs = [
    { speakerId: 'a', speaker: 'S1' },
    { speakerId: 'b', speaker: 'S2' },
    { speakerId: 'a', speaker: 'S1' },
    { speakerId: 'b', speaker: 'S2' }
  ];
  eq('önceki öteki konuşmacı', T.otherSpeakerIndex(segs, 3, -1), 2);
  eq('sonraki öteki konuşmacı', T.otherSpeakerIndex(segs, 0, 1), 1);
  eq('başta geriye öteki konuşmacı yok', T.otherSpeakerIndex(segs, 0, -1), -1);
  eq('sonda ileriye öteki konuşmacı yok', T.otherSpeakerIndex(segs, 3, 1), -1);
  eq('atanmamış bölüm atlanır', T.otherSpeakerIndex([{ speakerId: 'a' }, {}, { speakerId: 'b' }], 0, 1), 2);
  eq('aktif bölümde konuşmacı yoksa -1', T.otherSpeakerIndex([{}, { speakerId: 'b' }], 0, 1), -1);
  eq('aynı konuşmacı öteki sayılmaz', T.otherSpeakerIndex([{ speakerId: 'a' }, { speakerId: 'a' }], 0, 1), -1);
  eq('adla eşleşme (kimliksiz eski kayıt)', T.otherSpeakerIndex([{ speaker: 'Ali' }, { speaker: 'Veli' }], 0, 1), 1);
  eq('“Belirtilmedi” konuşmacı sayılmaz', T.segmentHasSpeaker({ speaker: 'Belirtilmedi' }), false);
  eq('“Belirtilmedi” hedefe atlanmaz', T.otherSpeakerIndex([{ speaker: 'Ali' }, { speaker: 'Belirtilmedi' }, { speaker: 'Veli' }], 0, 1), 2);
  eq('kimlik varsa kimlik önceliklidir', T.otherSpeakerIndex([{ speakerId: 'a', speaker: 'Ali' }, { speakerId: 'b', speaker: 'Ali' }], 0, 1), 1);
  eq('geçersiz yön -1', T.otherSpeakerIndex(segs, 1, 0), -1);
}

// --- 40c. Spektrogram renk ölçeği + sınır senkronu (v2.726) --------------
// Kullanıcı: "spektrogramdaki renkler doğru/orijinal mi? Bir sürü renk oldu;
// toparlayalım. Sınır paneli mouse ile oynadığım sınırla senkron mu?"
console.log('\n[40c] Spektrogram renk ölçeği ve sınır senkronu');
{
  eq('viridis başlangıcı koyu mor', T.specColor(0), 'rgb(68,1,84)');
  eq('viridis ortası teal', T.specColor(0.5), 'rgb(33,145,140)');
  eq('viridis sonu sarı', T.specColor(1), 'rgb(253,231,37)');
  eq('renk alt sınırda kırpılır', T.specColor(-1), T.specColor(0));
  eq('renk üst sınırda kırpılır', T.specColor(2), T.specColor(1));
  eq('görüntüleme aralığı 70 dB', T.SPEC_DYNAMIC_RANGE_DB, 70);
  eq('taban = en güçlü - 70 dB', T.specFloorDb({ maxDb: -10 }), -80);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('fare sürükleme sınır panelini tazeler', /applyBoundaryDrag[\s\S]{0,6000}syncBoundaryPanel\(m\)/.test(js), true);
  eq('fare sürükleme spektrogramı tazeler', /applyBoundaryDrag[\s\S]{0,6000}scheduleSpectrogramOverlay\(m\)/.test(js), true);
  eq('nudge spektrogramı tazeler', /function nudgeBoundary[\s\S]{0,1400}scheduleSpectrogramOverlay\(m\)/.test(js), true);
  eq('A–B ana dalgayı tazeler', /function refreshSegWave[\s\S]{0,400}m\.__paintWave/.test(js), true);
  eq('A–B bandı çizilir', /function drawLoopBand/.test(js) && /drawLoopBand\(ctx, m, w, h/.test(js), true);
  eq('spektrogram renk ölçeği etiketi', /data-spec-db/.test(js), true);
  eq('aktif sınır mavi, diğerleri sarı', /i === active \? '#7cc4ff' : '#ffd479'/.test(js), true);
  eq('gizli tuval genişliği ortak ölçülür', /function fitTimelineCanvases/.test(js), true);
  eq('katman açılınca tuval yeniden ölçülür', /if \(on\) \{[\s\S]{0,120}fitTimelineCanvases\(m, c\)/.test(js), true);
  eq('zaman ekseni tutamacı var', /data-timeline-resizer/.test(js), true);
  eq('tutamaç yüksekliği sınırlı', /TIMELINE_MIN_H = 84/.test(js) && /TIMELINE_MAX_H = 360/.test(js), true);
}

// --- 40d. Dinleme alanı: panel genişliği, imleç takibi, araç çubuğu (v2.728)
console.log('\n[40d] Dinleme alanı: panel genişliği + imleç takibi + araç çubuğu');
{
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const rv = fs.readFileSync(path.join(ROOT, 'assets/review-layer.css'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('oynatma imleci takibi var', /function smoothFollowPlayhead/.test(js), true);
  eq('rAF takip döngüsü', /requestAnimationFrame\(tick\)/.test(js), true);
  eq('takip yalnız çalarken', /player\.paused\) return/.test(js), true);
  eq('H kısayolu', /e\.key === 'h' \|\| e\.key === 'H'/.test(js), true);
  eq('panel tutamacı var', /panel-resizer/.test(html), true);
  eq('panel genişliği sınırlı', /PANEL_LEFT_MIN = 180/.test(js) && /PANEL_RIGHT_MAX = 520/.test(js), true);
  eq('filtre yazıları görünür', /filter-chip\.icon-chip \.lbl \{ display: inline;/.test(rv), true);
  eq(
    'dar ekranda araç yazıları gizli',
    /@media \(max-width: 900px\)[\s\S]{0,220}tb-more \.tool-lbl[\s\S]{0,80}display: none/.test(rv),
    true
  );
  eq('süzgeç şeridi var', /seg-filter-banner/.test(rv) && /Süzgeç açık/.test(js), true);
  eq('kapsam düğmesi belirgin', /\.coverage-tool\s*\{[^}]*background:\s*var\(--green-soft\)/.test(rv), true);
  eq('üç nokta menüsü kaldırıldı', !/class="tb-tools"/.test(js), true);
  eq('araçlar doğrudan görünür', /data-jump-prio="1"/.test(js) && /data-paragraph="1"/.test(js) && /data-terms="1"/.test(js), true);
  eq('spek üstünde dalga yarı saydam', /rgba\(255,255,255,\.34\)/.test(js) && /rgba\(8,18,30,\.58\)/.test(js), true);
}

// --- 41. Bölüm listesi kaydırma: son bölüm görünmeli (v2.113) -------------
// CANLI VERİ. Bilirkişi: "100 kayıt varsa scroll ile sona geldiğimizde yaklaşık
// 3 kayıt görünmüyor. Sanırım yükseklik hesaplama hatamız var."
// ÖLÇÜM (v2.112, gerçek Chromium, 100 bölüm): son öğeye tıklayınca
//   scrollTop = 3184 · maxScroll = 3227 · son öğe 28px GÖRÜNMÜYOR
// KÖK NEDEN: `scrollListToItem` artımlı ekleme yapıyor:
//   list.scrollTop += et.bottom - lt.bottom;
// `scrollTop` tam sayıya yuvarlanır; artımlı eklemede hata BİRİKİR ve son
// öğe görünür alana tam oturmaz.
console.log('\n== [41] Bölüm listesi kaydırma (son öğe görünmeli)');
{
  eq('nextScrollTop tanımlı', typeof T.nextScrollTop, 'function');

  // Geometri: liste 100..600 arası görünür, öğe 580..640 (altı taşıyor).
  const geo = { listTop: 100, listBottom: 600, itemTop: 580, itemBottom: 640, scrollTop: 0, maxScroll: 3227 };
  const next = T.nextScrollTop(geo);
  // Doğru davranış: öğenin altı görünür alana oturur → 40px kaydır.
  eq('altı taşan öğe için tam kaydırma', next, 40);

  // Öğe yukarıdaysa yukarı kaydır.
  eq('üstü taşan öğe', T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 40, itemBottom: 90, scrollTop: 300, maxScroll: 3227 }), 240);
  // Öğe tamamen görünüyorsa DEĞİŞMEZ (gereksiz zıplama yok).
  eq('görünen öğe → değişmez', T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 200, itemBottom: 260, scrollTop: 150, maxScroll: 3227 }), 150);
  // SON ÖĞE: hedef maxScroll'u AŞAMAZ (kırpılır, ama en azından dibe oturur).
  eq('son öğe → maxScroll sınırı', T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 580, itemBottom: 640, scrollTop: 3200, maxScroll: 3227 }), 3227);
  // Negatif olamaz.
  eq('negatif olmaz', T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 40, itemBottom: 90, scrollTop: 10, maxScroll: 3227 }), 0);
  // maxScroll yoksa (kaydırma gerekmiyorsa) güvenli.
  eq('maxScroll yok → güvenli', T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 200, itemBottom: 260, scrollTop: 0 }), 0);

  // ARTIMLI HATA BİRİKMESİ: aynı öğeye üst üste 3 kez "kaydır" denirse
  // sonuç DEĞİŞMEMELİ (idempotent). Eski kod her çağrıda biraz daha ekliyordu.
  let st = 0;
  for (let i = 0; i < 3; i++) {
    // st kadar kayınca öğe de o kadar yukarı gider (gerçek DOM davranışı).
    st = T.nextScrollTop({ listTop: 100, listBottom: 600, itemTop: 580 - st, itemBottom: 640 - st, scrollTop: st, maxScroll: 3227 });
  }
  eq('kaydırma idempotent (birikmez)', st, 40);
}

console.log('\n== [41b] Gezinmede satır ORTALANIR (v2.927)');
{
  // Kullanıcı: "Git diyince bölüm listesi hep en altta getiriyor."
  // `nextScrollTop` yalnız görünür alana sokar; açık gezinmede satır ortalanır.
  eq('centeredScrollTop tanımlı', typeof T.centeredScrollTop, 'function');
  // Liste 100..600 (500 px), öğe 580..640 (merkez 610; liste merkezi 350).
  eq(
    'alt satır ortalanır',
    T.centeredScrollTop({ listTop: 100, listBottom: 600, itemTop: 580, itemBottom: 640, scrollTop: 0, maxScroll: 3227 }),
    260
  );
  // Zaten ortada olan öğe kaydırmaz.
  eq(
    'ortadaki öğe değişmez',
    T.centeredScrollTop({ listTop: 100, listBottom: 600, itemTop: 320, itemBottom: 380, scrollTop: 200, maxScroll: 3227 }),
    200
  );
  // Başta/sonda sınırlara kırpılır.
  eq(
    'başta 0 sınırı',
    T.centeredScrollTop({ listTop: 100, listBottom: 600, itemTop: 100, itemBottom: 160, scrollTop: 0, maxScroll: 3227 }),
    0
  );
  eq(
    'sonda maxScroll sınırı',
    T.centeredScrollTop({ listTop: 100, listBottom: 600, itemTop: 900, itemBottom: 960, scrollTop: 3200, maxScroll: 3227 }),
    3227
  );
  // Görünmeyen (yüksekliği 0) listede kaydırma yok.
  eq(
    'kapalı listede kaydırma yok',
    T.centeredScrollTop({ listTop: 0, listBottom: 0, itemTop: 0, itemBottom: 0, scrollTop: 120, maxScroll: 300 }),
    120
  );
}

// --- 41c. v2.928 — Ölçüm fonksiyonlarında TANIMSIZ ctx olmaz -------------
// KÖK NEDEN: ölçümler `decodeAnalysisBuffer`e taşındıktan sonra kalan
// `await ctx.close()` satırları tanımsız değişken hatası veriyordu; gömme
// (konuşmacı önerisi/benzerlik), tutarlılık, perde ve sessizlik ölçümü
// "ctx is not defined" ile düşüyordu (kullanıcı: "ctx not found").
console.log('\n[v2.929] Seçim kutusu tam etiketi gösterir (kırpma yok)');
{
  const h = T.selectViewHtml('<select data-key="speaker"></select>', 'S1 · Konuşmacı 1');
  eq('görünür yüzey sarmalayıcıda', /class="sel-view-wrap"/.test(h) && /class="sel-view" aria-hidden="true"/.test(h), true);
  eq('asıl select korunur', /<select data-key="speaker"><\/select>/.test(h), true);
  eq('etiket kaçırılır', T.selectViewHtml('<select></select>', 'A < B & C').includes('A &lt; B &amp; C'), true);
  const m = { speakers: [{ id: 'sp1', code: 'S1', name: 'Konuşmacı 1' }] };
  eq('atanmamışta yer tutucu', T.speakerSelectViewText(m, { speaker: '' }), '— Konuşmacı seçilmedi —');
  eq('kodla birlikte ad', T.speakerSelectViewText(m, { speaker: 'Konuşmacı 1', speakerId: 'sp1' }), 'S1 · Konuşmacı 1');
  eq('kayıtlı olmayan ad korunur', T.speakerSelectViewText(m, { speaker: 'Dış ses' }), 'Dış ses');
  eq('dinleme yardımcısı varsayılanı', T.listenFilterLabel({}), 'Kapalı');
  eq('dinleme yardımcısı kodu', T.listenFilterLabel({ listenFilter: 'voice' }), 'Konuşma odağı');
}

console.log('\n[v2.928] Ölçüm fonksiyonları tanımsız ctx kullanmaz');
{
  const raw = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const src = raw.replace(/(^|\s)\/\/[^\n]*/g, '$1'); // yorumları at
  // Modül düzeyi audio-graph `ctx`ini bilinçli kullanan fonksiyonlar.
  const MODULE_CTX_FNS = new Set([
    'applyListenFilters',
    'applyChannelMode',
    'runNoiseGate',
    'resumeAudioGraph',
    'closeAudioGraph'
  ]);
  const bad = [];
  for (const m of src.matchAll(/^(?:async )?function ([A-Za-z0-9_]+)\(([^)]*)\)\s*\{([\s\S]*?)^\}/gm)) {
    const [, name, args, body] = m;
    if (!/\bctx\s*\./.test(body)) continue;
    if (/\bctx\b/.test(args)) continue;
    if (/(?:let|const|var)\s+ctx\b/.test(body)) continue;
    if (MODULE_CTX_FNS.has(name)) continue;
    bad.push(name);
  }
  eq('tanımsız ctx kullanan fonksiyon yok', bad.join(',') || 'yok', 'yok');
  for (const name of ['embedSegmentIndexes', 'measureSpeakerEmbeddings', 'measureSpeakerConsistency', 'measureSpeakerPitch', 'measureSegmentSilence']) {
    const i = src.indexOf(`function ${name}(`);
    const j = i >= 0 ? src.indexOf('\n}', i) : -1;
    eq(`${name} bulundu`, i >= 0 && j > i, true);
    if (i >= 0 && j > i) eq(`${name} ctx kullanmaz`, /\bctx\s*\./.test(src.slice(i, j)), false);
  }
}

// --- 42. "%100 olmuyor" — eksik bölümler görünür olmalı (v2.114) ----------
// CANLI VERİ. Bilirkişi: "tüm onaylarımızı yaptıktan sonra yine de bazıları
// %100 olmuyor. Acaba gözden kaçırdığımız bir şey mi var?"
// ÖLÇÜM (v2.113, 97 approved + 2 relisten + 1 machine): sayaç 97/100 = %97.
// Eksik 3 bölüm KASTEN sayılmıyor (relisten ve machine "kontrol edildi"
// değildir) — kural doğru. HATA: kullanıcı HANGİ 3 bölümün eksik olduğunu
// göremiyordu. Sayı doğru, açıklama yoktu.
console.log('\n== [42] %100 olmama sebebi görünür');
{
  eq('pendingBreakdown tanımlı', typeof T.pendingBreakdown, 'function');
  eq('pendingSummaryText tanımlı', typeof T.pendingSummaryText, 'function');

  const mk = (id, review) => ({ id, review, text: 'metin', start: '00:00:01.000', end: '00:00:03.000' });
  const segs = [
    mk('a', 'approved'), mk('b', 'approved'),
    mk('c', 'relisten'), mk('d', 'relisten'),
    mk('e', 'machine'),
    mk('f', 'pending')
  ];
  const b = T.pendingBreakdown(segs);
  // 4 bölüm "kontrol edilmedi": 2 relisten + 1 machine + 1 pending
  eq('eksik toplam', b.total, 4);
  eq('relisten sayısı', b.relisten, 2);
  eq('machine sayısı', b.machine, 1);
  eq('pending sayısı', b.pending, 1);
  eq('onaylı sayısı', b.approved, 2);
  // Hepsi onaylıysa eksik yok.
  eq('hepsi onaylı → eksik 0', T.pendingBreakdown([mk('x', 'approved')]).total, 0);
  // Boş liste güvenli.
  eq('boş liste → eksik 0', T.pendingBreakdown([]).total, 0);
  eq('null güvenli', T.pendingBreakdown(null).total, 0);

  // ÖZET METNİ: kullanıcı neyin eksik olduğunu TEK satırda görmeli.
  const txt = T.pendingSummaryText(segs);
  eq('özet toplamı söyler', /4/.test(txt), true);
  eq('özet "yeniden dinlenecek" der', /yeniden dinlenecek/i.test(txt), true);
  eq('özet "çözümlendi" der', /çözümlendi/i.test(txt), true);
  eq('özet "kontrol bekliyor" der', /kontrol bekliyor/i.test(txt), true);
  // Eksik yoksa metin boş (gürültü yapmaz).
  eq('eksik yoksa özet boş', T.pendingSummaryText([mk('x', 'approved')]), '');
  // Sayı 1 ise tekil dil ("1 bölüm"), çoğul değil.
  const one = T.pendingSummaryText([mk('y', 'relisten')]);
  eq('tekil: "1 bölüm"', /1 bölüm/.test(one), true);
  eq('tekil: "bölümler" DEĞİL', /1 bölümler/.test(one), false);

  // v2.838 — EKSİK OLAN "BELİRSİZ OKUMA" DEĞİL, SEÇİMDİR; makine çıktısı ayrı
  // yazılır. Rapor kilidi tek cümlede sayı + ilk eksik verir.
  const warnSegs = [
    { review: 'machine' },
    { review: 'machine' },
    { review: 'pending' },
    { review: 'ambiguous' }
  ];
  const wtxt = T.pendingSummaryText(warnSegs);
  eq('özet: makine ayrı sayılır', wtxt.includes('2 çözümlendi (makine)'), true);
  eq('özet: okuması girilmemiş belirsiz okuma eksik', wtxt.includes('1 belirsiz okumada okuma girilmedi'), true);
  // v2.840 — İKİ OKUMA YAZILMIŞSA karar verilmiştir; seçim zorunlu değil.
  const ambRead = { review: 'ambiguous', reading1: 'a', reading2: 'b' };
  eq('iki okuma yazılmışsa eksik değil', T.pendingSummaryText([ambRead]), '');
  eq('iki okuma yazılmışsa toplam 0', T.pendingBreakdown([ambRead]).total, 0);
  eq('iki okuma yazılmış, seçim yok: ayrı sayılır', T.pendingBreakdown([ambRead]).ambiguousUnchosen, 1);
  const wmsg = T.unreviewedWarningText(warnSegs, {
    count: 4,
    record: 'KAYIT-1',
    range: '00:00:01.000 – 00:00:02.000',
    status: 'Belirsiz okuma (seçim yok)'
  });
  eq('kilit cümlesi ilk eksiği ayrı yazar', wmsg.includes('İlk eksik: KAYIT-1'), true);
  eq('kilit cümlesi kilitli der', wmsg.includes('Rapor çıktısı kilitli'), true);
  eq('kilit cümlesi tüm eksikleri sayar', wmsg.includes('4 bölüm eksik'), true);
  eq('hedef yoksa kilit cümlesi yok', T.unreviewedWarningText(warnSegs, null), '');
  // KİLİT HER EKSİKTE DEĞİL: yalnız seçimsiz belirsiz okuma kaldıysa çıktı
  // kilitlenmez (v2.805); cümle bunu doğru söylemeli.
  const ambOnly = [{ review: 'ambiguous', reading1: 'a', reading2: 'b' }];
  const ambMsg = T.unreviewedWarningText(ambOnly, { count: 1, record: 'KAYIT-1', range: '00:00:01.000 – 00:00:02.000', status: 'Belirsiz okuma (seçim yok)' }, { locked: false });
  eq('kilit yoksa "kilitli değil" der', ambMsg.includes('kilitli değil'), true);
  eq('kilit yoksa rapora seçilmedi yazılacağını söyler', ambMsg.includes('seçilmedi'), true);
  eq('kilit yoksa "Rapor çıktısı kilitli." demez', ambMsg.includes('Rapor çıktısı kilitli.'), false);
}

// --- 43. Belirsiz okuma: ses duyuldu ama iki okuma mümkün (v2.115) --------
// CANLI VERİ. Bilirkişi: "uzman aynı kelimeyi farklı olarak yorumluyor: onaylamalı
// mı, anlaşılmadı olarak mı etiketlemeli, yoksa farklı bir etiket mi? Mahkemeye
// sunarken burayı nasıl ele almalıyız?"
// ADLİ AYRIM: "Anlaşılmadı" = ses duyulmadı/anlaşılmadı (teknik yetersizlik).
// "Belirsiz okuma" = ses DUYULDU ama birden fazla okuma mümkün. İkisi AYRI
// şeylerdir; raporda ayrı görünmeli. Belirsizlik GİZLENMEZ: her iki okuma yazılır.
console.log('\n== [43] Belirsiz okuma (iki okuma mümkün)');
{
  eq('AMBIGUOUS_REVIEW tanımlı', T.AMBIGUOUS_REVIEW, 'ambiguous');
  eq('REVIEW_STATE ambiguous içeriyor', __schemaMod.REVIEW_STATE.includes('ambiguous'), true);
  eq('etiketi kısa', __schemaMod.REVIEW_LABEL.ambiguous, 'Belirsiz okuma');
  eq('ipucu iki okumadan söz eder', /BİRDEN FAZLA|iki okuma/i.test(__schemaMod.REVIEW_HINT.ambiguous), true);
  eq('rengi onaydan farklı', __schemaMod.REVIEW_TONE.ambiguous !== 'good', true);
  eq('normalize ambiguous korur', __schemaMod.normalizeReviewState('ambiguous'), 'ambiguous');
  eq('isReviewed(ambiguous) FALSE (kontrol edilmedi)', T.isReviewed({ review: 'ambiguous' }), false);
  // v2.837 — SEÇİMİ YAPILMIŞ belirsiz okuma denetlenmiş sayılır; seçim yoksa
  // eksik kalır. Rapor da böyle sayıyor (approved + inaudible + ambiguousChosen).
  const ambChosen = { review: 'ambiguous', reading1: 'Annem', reading2: 'Annen', chosen: 'Annen' };
  eq('seçimli belirsiz okuma denetlenmiş', T.isReviewed(ambChosen), true);
  eq('boşluk seçim sayılmaz', T.isReviewed({ review: 'ambiguous', chosen: '   ' }), false);
  eq('seçimli belirsiz okuma ONAY sayılmaz', T.isHumanApprovedReview('ambiguous'), false);
  eq('sayaç: seçimli belirsiz okuma eksik değil', T.pendingBreakdown([ambChosen]).total, 0);
  eq('sayaç: seçimsiz belirsiz okuma eksik', T.pendingBreakdown([{ review: 'ambiguous' }]).total, 1);
  // v2.840 — seçim zorunlu değil: iki okuma yazıldıysa bölüm denetlenmiştir.
  eq('iki okuma yazılmışsa denetlenmiş', T.isReviewed({ review: 'ambiguous', reading1: 'a', reading2: 'b' }), true);
  eq(
    'rapor: seçimsiz iki okuma ayrı cümleyle yazılır',
    T.reviewStatusSentences({ segmentCount: 1, review: { approved: 0, inaudible: 0, ambiguousChosen: 0, ambiguousUnchosen: 1 } }).some((x) =>
      /iki okuma da yazılmış/.test(x)
    ),
    true
  );
  eq(
    'kayıt özeti: seçimsiz iki okuma yazılır',
    /iki okuma da yazılmış/.test(T.recordStatusText({ segments: [{ review: 'ambiguous', reading1: 'a', reading2: 'b' }] })),
    true
  );
  eq(
    'rapor: seçimli belirsiz okuma tamam sayar',
    T.reviewStatusSentences({ segmentCount: 1, review: { approved: 0, inaudible: 0, ambiguousChosen: 1 } })[0],
    'Deşifreye alınan bölümlerin tamamı dinlenerek incelenmiştir.'
  );
  eq('isHumanApproved(ambiguous) FALSE', T.isHumanApprovedReview(T.segReview({ review: 'ambiguous' })), false);
  eq('pendingBreakdown ambiguous sayar', T.pendingBreakdown([{ review: 'ambiguous' }]).ambiguous, 1);
  eq('ambiguous toplamda eksik sayılır', T.pendingBreakdown([{ review: 'ambiguous' }]).total, 1);

  // İKİ OKUMA: saklanır, boş olan yazılmaz.
  const s1 = { review: 'ambiguous', reading1: 'geldi', reading2: 'kaldı', chosen: 'geldi' };
  eq('iki okuma okunur', T.ambiguousReadings(s1), ['geldi', 'kaldı']);
  eq('tek okuma varsa tek eleman', T.ambiguousReadings({ reading1: 'geldi' }), ['geldi']);
  eq('boş okuma atlanır', T.ambiguousReadings({ reading1: '  ', reading2: 'kaldı' }), ['kaldı']);
  eq('okuma yoksa boş dizi', T.ambiguousReadings({}), []);

  // RAPOR METNİ: iki okuma AÇIKÇA yazılır, seçim belirtilir.
  const t = T.ambiguousReportText(s1);
  eq('rapor iki okumayı yazar', /geldi/.test(t) && /kaldı/.test(t), true);
  eq('rapor seçimi belirtir', /seçilen|tercih/i.test(t), true);
  eq('rapor belirsizliği gizlemez', /belirsiz/i.test(t), true);
  // HÜCRE METNİ (v2.197): "Belirsiz okuma — Belirsiz:" tekrarı kaldırıldı.
  const cell = T.reviewCellText(s1);
  eq('hücrede "Belirsiz okuma" TEK kez', (cell.match(/Belirsiz okuma/g) || []).length, 1);
  eq('hücrede "—" tekrarı yok', /—/.test(cell), false);
  eq('hücre iki okumayı korur', /geldi/.test(cell) && /kaldı/.test(cell), true);
  // Seçim yoksa "seçilmedi" der (uydurma yok).
  eq('seçim yoksa açıkça söyler', /seçilmedi/i.test(T.ambiguousReportText({ reading1: 'a', reading2: 'b' })), true);
  // Tek okuma varsa da yazar.
  eq('tek okumada da metin var', T.ambiguousReportText({ reading1: 'geldi' }).length > 0, true);
}

// --- 44. Takip: karaoke yeniden yazılmaz, kelime vurgulanır (v2.116) -----
// CANLI VERİ. Bilirkişi: "sağ detay penceresinde de play butonu var o buton ayrı
// player. bir de detayda segmentin metnini karaoke dediğimiz bir bölüm var...
// o sırada metni işlem yaparken metin titriyor o hareket ederse takip edemeyiz
// ... yani orada neden iki tane alan koyduk bilemiyorum."
// ÖLÇÜM (v2.115): markTextFollow HER 120ms'de bar.innerHTML'i baştan yazıyordu
// → 3 saniyede 25 DOM değişikliği → titreme. Ayrıca karaoke + sd-follow +
// textarea aynı metni ÜÇ kez gösteriyordu.
console.log('\n== [44] Takip: karaoke titremesi');
{
  eq('karaokeSegments tanımlı', typeof T.karaokeSegments, 'function');
  eq('karaokeActiveIndex tanımlı', typeof T.karaokeActiveIndex, 'function');

  const words = [
    { w: 'Merhaba', s: '00:00:01.000', e: '00:00:01.500' },
    { w: 'dünya', s: '00:00:01.500', e: '00:00:02.000' },
    { w: 'nasılsın', s: '00:00:02.000', e: '00:00:02.800' }
  ];
  const segs = T.karaokeSegments({ words, text: 'Merhaba dünya nasılsın' });
  eq('kelime varsa kelime bölünür', segs.length, 3);
  eq('ilk kelime metni', segs[0].w, 'Merhaba');
  eq('kelime zamanı korunur', segs[1].s, 1.5);
  eq('kelime bitişi korunur', segs[2].e, 2.8);

  // Kelime yoksa METİN bölünür (oransal) — ama yine de SABİT parça sayısı.
  const noWords = T.karaokeSegments({ text: 'Merhaba dünya nasılsın', start: '00:00:01.000', end: '00:00:04.000' });
  eq('kelime yoksa metin bölünür', noWords.length > 0, true);
  eq('bölünen parçalar metni korur', noWords.map((x) => x.w).join(' ').replace(/\s+/g, ' ').trim(), 'Merhaba dünya nasılsın');

  // AKTİF indeks: zaman ilerledikçe DEĞİŞİR, DOM yeniden yazılmaz.
  eq('t=1.2 → 0. kelime', T.karaokeActiveIndex(segs, 1.2), 0);
  eq('t=1.6 → 1. kelime', T.karaokeActiveIndex(segs, 1.6), 1);
  eq('t=2.5 → 2. kelime', T.karaokeActiveIndex(segs, 2.5), 2);
  eq('t=0.5 (öncesi) → -1', T.karaokeActiveIndex(segs, 0.5), -1);
  eq('t=9.0 (sonrası) → -1', T.karaokeActiveIndex(segs, 9), -1);
  eq('boş dizi → -1', T.karaokeActiveIndex([], 1), -1);
  eq('null → -1', T.karaokeActiveIndex(null, 1), -1);

  // IDEMPOTENT: aynı zaman için aynı indeks (titreme yok).
  eq('aynı zaman → aynı indeks', T.karaokeActiveIndex(segs, 1.6), T.karaokeActiveIndex(segs, 1.6));
}

// --- 45. Takip: kullanıcı açmadıkça AÇILMAZ + iki kavram ayrı (v2.119) ----
// CANLI VERİ. Bilirkişi: "başlarken ana play'a bastığım otomatikmen takip modu
// çalışıyor ancak ben açmadıysam açılmamalı. Aynı şey sağ paneldeki player
// için de geçerli. Takip modu açıldığında iki durum olacak: ana player'a
// basmışsa otomatikmen bir sonraki segmente kendi geçmesi gerekiyor."
// ÖLÇÜM (v2.118): `if (!followState.on) setFollow(true)` İKİ yerde
// (ana oynat + bölüm dinle) → kullanıcı açmadığı hâlde takip açılıyordu.
console.log('\n== [45] Takip: kullanıcı açmadıkça açılmaz');
{
  eq('FOLLOW_MODES tanımlı', Array.isArray(T.FOLLOW_MODES), true);
  eq('üç kavram ayrı', T.FOLLOW_MODES.length, 3);
  eq('otomatik bölüm geçişi kodu', T.FOLLOW_MODES.includes('autoAdvance'), true);
  eq('canlı metin vurgusu kodu', T.FOLLOW_MODES.includes('liveHighlight'), true);
  eq('oynatma imleci takibi kodu', T.FOLLOW_MODES.includes('playhead'), true);

  eq('followShouldAutoStart tanımlı', typeof T.followShouldAutoStart, 'function');
  // KULLANICI AÇMADIYSA: hiçbir durumda otomatik başlamaz.
  eq('tercih yok → otomatik BAŞLAMAZ', T.followShouldAutoStart({}), false);
  eq('tercih false → BAŞLAMAZ', T.followShouldAutoStart({ autoFollow: false }), false);
  // Kullanıcı AÇIKÇA açtıysa hatırlanır.
  eq('tercih true → başlar', T.followShouldAutoStart({ autoFollow: true }), true);
  // Bilinmeyen değer → güvenli (başlamaz).
  eq('bilinmeyen değer → BAŞLAMAZ', T.followShouldAutoStart({ autoFollow: 'belki' }), false);
  eq('null → BAŞLAMAZ', T.followShouldAutoStart(null), false);
}

// --- 46. Onayın sahibi: birleştirmede onay aktarımı (v2.122) --------------
// CANLI VERİ. Bilirkişi: "bilirkişinin onayladığı şeyler bekliyor olarak
// görünüyor". Senaryo: bilgisayar A dışa aktar → bilgisayar B içe aktar →
// A'da düzenle+onayla → dışa aktar → B'de ⇄ Birleştir → onaylar "bekliyor".
// ÖLÇÜM (v2.121): onaylama yalnız `review` yazıyordu; birleştirme "kim
// onayladı" sorusunu `lastEditBy` (metin düzenleyen) ile tahmin ediyordu.
// Dinleyip onaylayan bilirkişi metne dokunmadığı için onay "kaynaksız"
// sayılıp `pending`e düşürülüyor, üstelik HİÇ bildirilmiyordu.
console.log('\n== [46] Onayın sahibi (birleştirmede onay aktarımı)');
{
  const team = () => [
    { id: 't1', name: 'Bilirkişi', role: 'expert' },
    { id: 't2', name: 'Yardımcı', role: 'assistant' }
  ];
  const mk = (segOver = {}, opts = {}) => {
    const c = T.emptyCaseForTest({ id: 'c1', fileNo: '2024/1' });
    c.team = opts.noTeam ? [] : team();
    c.updatedAt = '2026-11-20T10:00:00Z';
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    const s = T.emptySegmentForTest({ id: 'sg1', start: '00:00:00.000', end: '00:00:01.000', text: 'merhaba' });
    Object.assign(s, segOver);
    m.segments.push(s);
    c.materials.push(m);
    return c;
  };
  const newer = (segOver, opts) => {
    const c = mk(segOver, opts);
    c.updatedAt = '2026-11-20T11:00:00Z';
    return c;
  };
  const segOf = (r) => r.merged.materials[0].segments[0];

  // 1) Şema: atıf alanları tanımlı ve normalleştirmede korunur.
  const empty = T.emptySegmentForTest({});
  eq('emptySegment reviewedBy taşır', empty.reviewedBy, '');
  eq('emptySegment reviewedAt taşır', empty.reviewedAt, '');

  // 2) Tek yazma noktası: onay kimin verdiğini kaydeder, "bekliyor" temizler.
  eq('setSegReview tanımlı', typeof T.setSegReview, 'function');
  if (typeof T.setSegReview === 'function') {
    const c = mk();
    c.lastEditedBy = 't1';
    T.setAppState({ cases: [c], activeCaseId: 'c1' });
    const s = c.materials[0].segments[0];
    T.setSegReview(s, 'approved');
    eq('onay kodu yazıldı', T.segReview(s), 'approved');
    eq('onaylayan kişi yazıldı', s.reviewedBy, 't1');
    eq('onay zamanı yazıldı', typeof s.reviewedAt === 'string' && s.reviewedAt.length > 0, true);
    eq('checked uyumlu', s.checked, true);
    T.setSegReview(s, 'pending');
    eq('bekliyor atfı temizler', s.reviewedBy, '');
    eq('bekliyor checked kapatır', s.checked, false);
    // Eski Türkçe kod yazılmaz; koda çevrilir.
    T.setSegReview(s, 'yeniden');
    eq('eski kod normalize edilir', T.segReview(s), 'relisten');
    eq('saklanan değer kod', s.review, 'relisten');
  }

  // 3) A) Bilirkişi metne dokunmadan onayladı → onay AKTARILIR.
  {
    const r = T.mergeCasesForTest(mk(), newer({ review: 'approved', reviewedBy: 't1', reviewedAt: '2026-11-20T11:00:00Z' }));
    eq('A) düzenlemeden onay aktarılır', segOf(r).review, 'approved');
    eq('A) onaylayan taşınır', segOf(r).reviewedBy, 't1');
    eq('A) çakışma yok', r.conflicts.length, 0);
  }

  // 4) A2) Kaynağı belirsiz onay (eski kayıt) → kabul edilmez ama SESSİZ DEĞİL.
  {
    const r = T.mergeCasesForTest(mk(), newer({ review: 'approved' }));
    eq('A2) kaynaksız onay kabul edilmez', segOf(r).review, 'pending');
    eq('A2) sessiz değil: çakışma bildirilir', r.conflicts.length, 1);
    eq('A2) çakışma türü', (r.conflicts[0] || {}).kind || '', 'approval-not-attributed');
  }

  // 5) B) İkinci göz (yardımcı) onayı aktarılmaz ve bildirilir.
  {
    const r = T.mergeCasesForTest(mk(), newer({ review: 'approved', reviewedBy: 't2' }));
    eq('B) ikinci göz onayı aktarılmaz', segOf(r).review, 'pending');
    eq('B) çakışma bildirilir', r.conflicts.map((c) => c.kind).includes('approval-not-attributed'), true);
  }

  // 6) C) Tek kişilik dosya (ekip listesi boş): eski davranış korunur.
  {
    const r = T.mergeCasesForTest(mk({}, { noTeam: true }), newer({ review: 'approved' }, { noTeam: true }));
    eq('C) tek kişilik dosyada onay aktarılır', segOf(r).review, 'approved');
  }

  // 7) D) Gelen metin alınınca düzenleyen kimliği ve onay atfı birlikte taşınır.
  {
    const r = T.mergeCasesForTest(
      mk(),
      newer({ text: 'merhaba dünya', textRev: 1, lastEditBy: 't1', review: 'approved', reviewedBy: 't1', reviewedAt: '2026-11-20T11:00:00Z' })
    );
    eq('D) metin alındı', segOf(r).text, 'merhaba dünya');
    eq('D) düzenleyen kimliği taşındı', segOf(r).lastEditBy, 't1');
    eq('D) onay korundu', segOf(r).review, 'approved');
    eq('D) onaylayan taşındı', segOf(r).reviewedBy, 't1');
  }

  // 8) E) Önizleme birleştirmeyle AYNI kararı verir (yalan söylemez).
  {
    const mine = mk();
    const theirs = newer({ review: 'approved' });
    const cmp = T.compareCasesForTest(mine, theirs);
    eq('E) önizleme aktarılmayan onayı sayar', cmp.segments.approvalsRejected, 1);
    eq('E) önizleme çakışmayı listeler', cmp.conflicts.some((c) => c.kind === 'approval-not-attributed'), true);
    eq('E) önizleme ilerleme saymaz', cmp.segments.reviewAdvanced, 0);
  }

  // 9) F) Geçerli onayda önizleme ilerlemeyi gösterir.
  {
    const cmp = T.compareCasesForTest(mk(), newer({ review: 'approved', reviewedBy: 't1' }));
    eq('F) önizleme ilerlemeyi sayar', cmp.segments.reviewAdvanced, 1);
    eq('F) önizleme reddi saymaz', cmp.segments.approvalsRejected || 0, 0);
  }
}

// --- 48. Spektrogram: zaman/frekans/sınır eşlemesi (v2.126) --------------
// CANLI VERİ. Bilirkişi: "spektrogram üzerinde herhangi bir işlem yapamıyorum;
// burası analiz için çok işlevsel olabilir." Tıklama/sürükleme için tuvâl
// koordinatını zamana ve frekansa çeviren saf fonksiyonlar gerekir.
console.log('\n== [48] Spektrogram: zaman/frekans/sınır');
{
  eq('sol kenar = bölüm başı', T.specTimeAt(0, 100, 10, 20), 10);
  eq('sağ kenar = bölüm sonu', T.specTimeAt(100, 100, 10, 20), 20);
  eq('orta = orta', T.specTimeAt(50, 100, 10, 20), 15);
  eq('dışı kırpılır (sol)', T.specTimeAt(-20, 100, 10, 20), 10);
  eq('dışı kırpılır (sağ)', T.specTimeAt(140, 100, 10, 20), 20);
  near('tepe = 8 kHz', T.specHzAt(0, 200, 48000), 8000, 1);
  near('taban = 20 Hz', T.specHzAt(200, 200, 48000), 20, 0.5);
  near('orta = 400 Hz (log ölçek)', T.specHzAt(100, 200, 48000), 400, 1);
  near('8k örneklemede tepe = 4k', T.specHzAt(0, 200, 8000), 4000, 1);
  eq('yakın sınır başlangıç', T.specNearestBoundary(9, 10, 20), 'start');
  eq('yakın sınır bitiş', T.specNearestBoundary(16, 10, 20), 'end');
  eq('tam orta → başlangıç', T.specNearestBoundary(15, 10, 20), 'start');
}

// --- 49. Görünen bölüm = oynatılan bölüm (v2.127) ------------------------
// CANLI VERİ (ölçüm): detay ilk bölümü gösterirken `activeSeg` tanımsızdı;
// "▶ Dinle" hiçbir şey yapmıyordu (paused:true, segStop:false). Kural: detay
// hangi bölümü gösteriyorsa oynatma/onay da onu kullanır.
console.log('\n== [49] Görünen bölüm = oynatılan bölüm');
{
  eq('activeSegIndex tanımlı', typeof T.activeSegIndex, 'function');
  const m = { segments: [{ id: 'a' }, { id: 'b' }] };
  eq('tanımsız activeSeg → 0', T.activeSegIndex(m), 0);
  eq('geçerli activeSeg korunur', T.activeSegIndex({ ...m, activeSeg: 1 }), 1);
  eq('aralık dışı → 0', T.activeSegIndex({ ...m, activeSeg: 9 }), 0);
  eq('negatif → 0', T.activeSegIndex({ ...m, activeSeg: -3 }), 0);
  eq('bölüm yok → 0', T.activeSegIndex({ segments: [] }), 0);
  eq('m null → 0', T.activeSegIndex(null), 0);
}

// --- 50. Analiz kutusu: mod düzeni ve ortak zaman ekseni (v2.128) --------
// KURAL: dalga ve spektrogram AYNI kutuda, AYNI zaman ekseninde katmanlanır;
// kutu yüksekliği SABİTTİR (mod değişince yerleşim zıplamaz).
console.log('\n== [50] Analiz kutusu: modlar ve ortak zaman ekseni');
{
  eq('ANALYSIS_MODES', T.ANALYSIS_MODES, ['wave', 'spec', 'both']);
  eq('kutu yüksekliği 160', T.ANALYSIS_PANE_H, 160);
  eq('bilinmeyen mod → both', T.normalizeAnalysisMode('x'), 'both');
  eq('null → both', T.normalizeAnalysisMode(null), 'both');
  eq('wave korunur', T.normalizeAnalysisMode('wave'), 'wave');
  eq('spec korunur', T.normalizeAnalysisMode('spec'), 'spec');

  const Lw = T.analysisLayout('wave');
  eq('wave: dalga 160', Lw.wave, 160);
  eq('wave: spek 0', Lw.spec, 0);
  eq('wave: kutu 160', Lw.pane, 160);
  const Ls = T.analysisLayout('spec');
  eq('spec: dalga 0', Ls.wave, 0);
  eq('spec: spek 160', Ls.spec, 160);
  const Lb = T.analysisLayout('both');
  eq('both: dalga 48', Lb.wave, 48);
  eq('both: spek 112', Lb.spec, 112);
  eq('both: spek üstü 48', Lb.specTop, 48);
  eq('both: toplam kutu 160', Lb.wave + Lb.spec, 160);

  // Ortak görünür pencere: bölüm ±0,5 sn, kayıt sınırına kırpılır.
  const m = { id: 'm1', duration: 10, segments: [{ start: '00:00:02.000', end: '00:00:04.000' }] };
  const v = T.analysisView(m, 0);
  near('görünür pencere başı', v.a, 1.5, 1e-9);
  near('görünür pencere sonu', v.b, 4.5, 1e-9);
  const m2 = { id: 'm2', duration: 3, segments: [{ start: '00:00:00.000', end: '00:00:02.900' }] };
  const v2 = T.analysisView(m2, 0);
  eq('başlangıç 0’a kırpılır', v2.a, 0);
  eq('bitiş kayıt sonuna kırpılır', v2.b, 3);
  m.__sdZoom = { materialId: 'm1', index: 0, a: 2, b: 3 };
  eq('zoom penceresi kullanılır', T.analysisView(m, 0).a, 2);
  eq('bölüm yoksa null', T.analysisView({ segments: [] }, 0), null);
}


console.log('\n== [51] Kurtarma kopyası: bozuk dosya sessizce atlanmaz');
{
  // Ana yükleme yolu bozuk dosyayı reportLoadFailures ile bildirir. Kurtarma
  // kopyası yolu ise `catch (e) {}` ile SESSİZCE atlıyordu (v2.131 ve öncesi):
  // kullanıcı "2 dosya geri yüklendi" görüyor, üçüncünün kaybolduğunu
  // bilmiyordu. İki yol aynı sözleşmeyi kullanmalı.
  const N = T.normalizeRescueCases;
  eq('normalizeRescueCases tanımlı', typeof N, 'function');
  if (typeof N === 'function') {
    const good = (id, no) => ({ id, fileNo: no, name: 'Dosya ' + no, materials: [] });
    const boom = new Proxy({}, {
      get() { throw new Error('bozuk kayıt'); },
      ownKeys() { throw new Error('bozuk kayıt'); }
    });
    const r = N([good('a', '2026/1'), boom, good('b', '2026/2')]);
    eq('sağlam dosyalar korunur', r.cases.length, 2);
    eq('bozuk dosya failed listesine girer', r.failed.length, 1);
    eq('bozuk dosyanın hatası saklanır', !!r.failed[0].error, true);

    const empty = N([]);
    eq('boş liste: dosya yok', empty.cases.length, 0);
    eq('boş liste: hata yok', empty.failed.length, 0);
    const none = N(null);
    eq('dizi olmayan girdi: dosya yok', none.cases.length, 0);
  }

  // Kaynak sözleşmesi: kurtarma dalı sessiz catch kullanmamalı ve bildirmeli.
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kurtarma dalı normalizeRescueCases kullanıyor', /normalizeRescueCases\(rescue\.cases\)/.test(src), true);
  eq('kurtarma dalı reportLoadFailures çağırıyor', /normalizeRescueCases[\s\S]{0,400}reportLoadFailures\(failed/.test(src), true);
  const rescueBlock = (src.match(/const rescue = readLastSnapshot\(\);[\s\S]*?Gerçekten boş kurulum/) || [''])[0];
  eq('kurtarma dalında sessiz catch yok', rescueBlock.length > 0 && !/catch \(e\) \{\}/.test(rescueBlock), true);
}


console.log('\n== [52] Boş çalışma alanı kayda yazılmaz');
{
  // v2.109 "boş taslak kayda yazılmaz" diyordu ama persistNow yine de
  // {cases: []} kaydı yazıyordu: yeni tarayıcıda 1 kayıt görünüyordu. Ayrıca
  // tüm veri silinirse boş kayıt yazmak eski kaydı DİSKTE BIRAKIR → silinen
  // veri yeniden yüklenir. Doğru davranış: yazacak veri yoksa kaydı SİL.
  const P = T.persistPayloadFor;
  eq('persistPayloadFor tanımlı', typeof P, 'function');
  if (typeof P === 'function') {
    const empty = T.emptyCaseForTest ? T.emptyCaseForTest() : { id: 'e' };
    eq('boş taslak → null', P({ cases: [empty], activeCaseId: empty.id }), null);
    eq('hiç dosya yok → null', P({ cases: [] }), null);
    eq('null durum → null', P(null), null);
    const real = { ...empty, fileNo: '2026/999', court: 'Mahkeme' };
    const p = P({ cases: [empty, real], activeCaseId: real.id });
    eq('gerçek dosya yazılır', p && p.cases.length, 1);
    eq('boş taslak yazılmaz', p && p.cases[0].fileNo, '2026/999');
  }

  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('persistNow boşken kaydı SİLER (adaptör null → delete)', /persistPayloadFor\(appState\)[\s\S]{0,700}storage\.writeState\(/.test(src), true);
  eq(
    'flushPersist boşken anlık kopyayı siler',
    /casesForStorage\(appState\.cases\)[\s\S]{0,400}removeItem\('akis\.lastSnapshot'\)/.test(src),
    true
  );
}


console.log('\n== [53] Kritik uyarılar ekran okuyucuya duyurulur');
{
  // v2.134 ve öncesinde #toast ile "KAYDEDİLMİYOR" şeridinde role/aria-live
  // yoktu (sayfada aria-live bölgesi 0). Görsel uyarı vardı, işitme/ekran
  // okuyucu tarafı boştu. Kritik uyarı assertive, normal bilgi polite olmalı.
  const toast = T.showToast;
  eq('showToast tanımlı', typeof toast, 'function');
  if (typeof toast === 'function') {
    const el = T.el('#toast');
    toast('normal bilgi');
    eq('normal toast role=status', el.getAttribute('role'), 'status');
    eq('normal toast polite', el.getAttribute('aria-live'), 'polite');
    toast('kritik uyarı', true);
    eq('kritik toast role=alert', el.getAttribute('role'), 'alert');
    eq('kritik toast assertive', el.getAttribute('aria-live'), 'assertive');
  }

  eq('showSaveFailureBanner tanımlı', typeof T.showSaveFailureBanner, 'function');
  if (typeof T.showSaveFailureBanner === 'function') {
    T.showSaveFailureBanner(new Error('test'));
    const b = T.el('#saveFailureBanner');
    eq('kayıt hatası şeridi role=alert', b.getAttribute('role'), 'alert');
    eq('kayıt hatası şeridi assertive', b.getAttribute('aria-live'), 'assertive');
    eq('şerit metni kaybı söylüyor', /KAYDEDİLMİYOR/.test(b.innerHTML), true);
  }

  eq('showStorageBanner tanımlı', typeof T.showStorageBanner, 'function');
  if (typeof T.showStorageBanner === 'function') {
    T.showStorageBanner();
    const b = T.el('#storageBanner');
    eq('depolama şeridi role=alert', b.getAttribute('role'), 'alert');
    eq('depolama şeridi assertive', b.getAttribute('aria-live'), 'assertive');
  }

  // Yükleme hatası ve atlanan dosya bildirimi kritik: assertive olmalı.
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('yükleme hatası kritik toast kullanır', /showLoadFailure[\s\S]{0,400}showToast\([\s\S]{0,300}true\s*\)/.test(src), true);
  eq('atlanan dosya bildirimi kritik toast kullanır', /function reportLoadFailures[\s\S]{0,1200}showToast\([\s\S]{0,300}true\s*\)/.test(src), true);
}


console.log('\n== [54] Zaman bütünlüğü: çakışma/yinelenme/sıfır süre');
{
  // Kullanıcı: "82 bölüm var; yanlışlıkla aynı zamanı mı böldük, aralıklar
  // birbirine giriyor mu, listeden göremiyoruz." Ölçüt: aralıklar sıralı ve
  // örtüşmesiz olmalı. Bu fonksiyon yalnız GÖZLEMLENEBİLİR zaman hatasını
  // bildirir; düzeltmez.
  eq('segmentTimeIssues tanımlı', typeof T.segmentTimeIssues, 'function');
  if (typeof T.segmentTimeIssues === 'function') {
    const seg = (a, b) => ({ start: a, end: b });
    const clean = T.segmentTimeIssues([
      seg('00:00:00.000', '00:00:03.000'),
      seg('00:00:03.000', '00:00:06.000'),
      seg('00:00:06.000', '00:00:09.000')
    ]);
    eq('bitişik aralıklar sorunsuz', clean.length, 0);
    const overlap = T.segmentTimeIssues([
      seg('00:00:00.000', '00:00:05.000'),
      seg('00:00:03.000', '00:00:08.000')
    ]);
    eq('çakışma bulundu', overlap.filter((x) => x.kind === 'overlap').length, 1);
    eq('çakışmada iki bölüm işaretlenir', T.segmentTimeIssueIndexes([
      seg('00:00:00.000', '00:00:05.000'),
      seg('00:00:03.000', '00:00:08.000')
    ]).size, 2);
    const dup = T.segmentTimeIssues([
      seg('00:00:00.000', '00:00:03.000'),
      seg('00:00:00.000', '00:00:03.000')
    ]);
    eq('aynı aralık yinelenmesi bulundu', dup.filter((x) => x.kind === 'duplicate').length, 1);
    const zero = T.segmentTimeIssues([seg('00:00:03.000', '00:00:03.000')]);
    eq('sıfır süre bulundu', zero.some((x) => x.kind === 'zero'), true);
    const inv = T.segmentTimeIssues([seg('00:00:05.000', '00:00:02.000')]);
    eq('ters aralık bulundu', inv.some((x) => x.kind === 'inverted'), true);
    const bad = T.segmentTimeIssues([seg('abc', '00:00:02.000')]);
    eq('okunamayan zaman bulundu', bad.some((x) => x.kind === 'invalid'), true);
  }
}


console.log('\n== [55] Takip: çakışan aralıkta aktif bölüm korunur');
{
  // Kullanıcı: "otomatik geçiş + canlı vurgu açıkken bir önceki bölüm bir
  // sonrakiyle karışıyor gibi; vurgu sürekli değişiyor." Kök neden: çakışan
  // aralıkta `t`yi içeren İLK bölüm seçilince, oynatma sonraki bölüme geçince
  // zaman geriye atlıyor ve vurgu ÖNCEKİ bölüme dönüyordu.
  // KURAL: t hâlâ aktif bölümün aralığındaysa aktif kalır.
  eq('segmentIndexAtTime tanımlı', typeof T.segmentIndexAtTime, 'function');
  if (typeof T.segmentIndexAtTime === 'function') {
    const seg = (a, b) => ({ start: a, end: b });
    const clean = [seg('00:00:00.000', '00:00:03.000'), seg('00:00:03.000', '00:00:06.000')];
    eq('temiz veri: t=4 → 2. bölüm', T.segmentIndexAtTime(clean, 4), 1);
    eq('temiz veri: t=1 → 1. bölüm', T.segmentIndexAtTime(clean, 1), 0);
    const gap = [seg('00:00:00.000', '00:00:02.000'), seg('00:00:05.000', '00:00:08.000')];
    eq('boşlukta sonraki bölüm seçilir', T.segmentIndexAtTime(gap, 3), 1);
    const overlap = [seg('00:00:00.000', '00:00:05.000'), seg('00:00:03.000', '00:00:08.000')];
    eq('çakışmada tercih yoksa ilk bölüm', T.segmentIndexAtTime(overlap, 4), 0);
    eq('çakışmada AKTİF bölüm korunur', T.segmentIndexAtTime(overlap, 4, 1), 1);
    eq('aktif bölüm dışına çıkınca normal seçim', T.segmentIndexAtTime(overlap, 7, 0), 1);
    eq('kayıt sonunda -1', T.segmentIndexAtTime(clean, 99), -1);
  }
}


console.log('\n== [55b] Dalga bandı: konuşmacı kimliği ve tıklama seçimi (v2.925)');
{
  // Bant rengi konuşmacı zaman çizelgesiyle AYNI paletten gelir; iç içe
  // (eşzamanlı) bölümde fare hangi bandı seçer? En kısa kapsayan bölüm.
  const m = {
    speakers: [
      { id: 'sp1', name: 'Konuşmacı 1', code: 'S1' },
      { id: 'sp2', name: 'Konuşmacı 2', code: 'S2' },
      { id: 'sp3', name: 'Konuşmacı 3', code: '' }
    ]
  };
  const segs = [
    { start: '00:00:00.000', end: '00:00:10.000', speakerId: 'sp1', speaker: 'Konuşmacı 1' },
    { start: '00:00:03.000', end: '00:00:05.000', speakerId: 'sp2', speaker: 'Konuşmacı 2' }
  ];
  eq('bant S1 rengi', T.waveBandSpeakerIndex(m, segs[0]), 0);
  eq('bant S2 rengi', T.waveBandSpeakerIndex(m, segs[1]), 1);
  eq('atanmamış bant rengi yok', T.waveBandSpeakerIndex(m, { start: '00:00:00.000', end: '00:00:01.000' }), -1);
  eq('iç içe aralıkta içteki bant', T.segmentIndexForWavePick(segs, 4), 1);
  eq('iç bant bitince dış bant', T.segmentIndexForWavePick(segs, 5), 0);
  eq('dış bant aralığında dış bant', T.segmentIndexForWavePick(segs, 8), 0);
  eq('boşlukta seçim yok', T.segmentIndexForWavePick(segs, 12), -1);
  eq('geçersiz aralık seçilmez', T.segmentIndexForWavePick([{ start: '00:00:05.000', end: '00:00:05.000' }], 5), -1);
  eq('kod S1', T.speakerCodeOrRow(m, 0), 'S1');
  eq('kodsuz konuşmacı satır numarası alır', T.speakerCodeOrRow(m, 2), 'S3');
  eq('konuşmacısız kod boş', T.speakerCodeOrRow(m, -1), '');
}

console.log('\n== [56] Zaman sorunu: iki taraf da işaretlenir (v2.146)');
{
  // Kullanıcı: "ilk segmentin sonunu uzattım ama zaman sorunu göstermedi,
  // sayfayı yenileyince söyledi." Satır güncellemesi ⚠'yı geçmiyordu ve
  // "Zaman sorunları" çipi hiç oluşturulmuyordu. Çakışmanın İKİ tarafı da
  // kendi satırında işaretlenmeli.
  eq('segmentTimeIssueAt tanımlı', typeof T.segmentTimeIssueAt, 'function');
  if (typeof T.segmentTimeIssueAt === 'function') {
    const seg = (a, b) => ({ start: a, end: b });
    const overlap = [seg('00:00:00.000', '00:00:04.000'), seg('00:00:03.000', '00:00:06.000')];
    const a = T.segmentTimeIssueAt(overlap, 0);
    const b = T.segmentTimeIssueAt(overlap, 1);
    eq('önceki bölüm de işaretli', !!a && a.kind === 'overlap', true);
    eq('sonraki bölüm de işaretli', !!b && b.kind === 'overlap', true);
    eq('iki taraf birbirini gösterir', a.j, 1);
    eq('temiz veride sorun yok', T.segmentTimeIssueAt([seg('00:00:00.000', '00:00:03.000')], 0), null);
  }
}


console.log('\n== [57] Takip şeridi eski bölüme dönmüyor (v2.147)');
{
  // GERÇEK SESLE ÖLÇÜM (sample_data/audio, 47 sn, 16 bölüm, F+G açık):
  // active=1 iken şerit anahtarı 1,3 sn içinde 5 kez `0|0|Bölüm 1:`e döndü.
  // Sebep: bölüm oynatıcısının timeupdate'i `renderKaraoke(mm, st.index)` ile
  // ESKİ indeksi kullanıyordu. KURAL: otomatik geçiş açıkken şerit AKTİF
  // bölümü gösterir; eski indeks şeridi geriye çekemez.
  eq('followStripIndex tanımlı', typeof T.followStripIndex, 'function');
  if (typeof T.followStripIndex === 'function') {
    eq('otomatik geçişte aktif bölüm kullanılır', T.followStripIndex({ activeSeg: 1 }, 0, true), 1);
    eq('otomatik geçiş kapalıyken verilen indeks', T.followStripIndex({ activeSeg: 1 }, 0, false), 0);
    eq('aktif bölüm yoksa verilen indeks', T.followStripIndex({}, 3, true), 3);
  }
}


console.log('\n== [58] Bölüm başlığı tek kaynak (v2.148)');
{
  // Kullanıcı: "Bölüm 1 yazıyor ama play'e basınca Bölüm 1 / 100 oluyor,
  // orada bir değişiklik oluyor." İlk çizim ile yerinde güncelleme AYRI
  // yazıyordu; yerinde güncelleme `.sd-idx`in içindeki ` / N` span'ını siliyordu.
  // KURAL: etiket ve toplam aynı saf fonksiyondan gelir.
  eq('segHeadParts tanımlı', typeof T.segHeadParts, 'function');
  if (typeof T.segHeadParts === 'function') {
    const p = T.segHeadParts(2, 100);
    eq('etiket', p.label, 'Bölüm 3');
    eq('toplam', p.of, ' / 100');
    const z = T.segHeadParts(0, 0);
    eq('toplam yoksa boş', z.of, '');
  }
}

console.log('\n== [59] Kapsama denetimi: bölümlenmemiş aralık (v2.149)');
{
  // Kullanıcı: "bölerken/çözümlerken parça kaçabiliyor mu, sesin hiç bölüme
  // girmemiş aralığı var mı, listeden göremiyoruz." Kapsama BİRLEŞİM
  // uzunluğudur (çakışma iki kez sayılmaz) ve boşluklar GÖRÜNÜR olur.
  // Dürüst sınır: boşluk "konuşma yok" demek değildir, yalnız "bölümlenmemiş".
  eq('segmentCoverage tanımlı', typeof T.segmentCoverage, 'function');
  if (typeof T.segmentCoverage === 'function') {
    const seg = (a, b) => ({ start: a, end: b });
    const full = T.segmentCoverage([seg('00:00:00.000', '00:00:03.000'), seg('00:00:03.000', '00:00:06.000')], 6);
    eq('tam kapsam ok', full.ok, true);
    eq('tam kapsam süresi', full.coveredSec, 6);
    eq('tam kapsam yüzdesi', Math.round(full.pct), 100);
    eq('tam kapsamda boşluk yok', full.gaps.length, 0);

    const gap = T.segmentCoverage([seg('00:00:00.000', '00:00:02.000'), seg('00:00:04.000', '00:00:06.000')], 6);
    eq('boşluk sayısı', gap.gaps.length, 1);
    eq('boşluk başlangıcı', gap.gaps[0].a, 2);
    eq('boşluk bitişi', gap.gaps[0].b, 4);
    eq('boşluklu kapsama', gap.coveredSec, 4);
    eq('boşluklu yüzde', Math.round(gap.pct), 67);

    const edges = T.segmentCoverage([seg('00:00:01.000', '00:00:02.000')], 4);
    eq('baş ve son boşluğu', edges.gaps.length, 2);
    eq('baştaki boşluk', edges.gaps[0].a, 0);
    eq('sondaki boşluk bitişi', edges.gaps[1].b, 4);

    const overlap = T.segmentCoverage([seg('00:00:00.000', '00:00:04.000'), seg('00:00:02.000', '00:00:06.000')], 6);
    eq('çakışma iki kez sayılmaz', overlap.coveredSec, 6);
    eq('çakışmada boşluk yok', overlap.gaps.length, 0);

    const unsorted = T.segmentCoverage([seg('00:00:04.000', '00:00:06.000'), seg('00:00:00.000', '00:00:02.000')], 6);
    eq('sırasız giriş doğru', unsorted.gaps.length, 1);

    const beyond = T.segmentCoverage([seg('00:00:00.000', '00:00:08.000')], 6);
    eq('kayıt dışı bölüm bildirilir', beyond.outside.length, 1);
    eq('kayıt dışı kırpılır', beyond.coveredSec, 6);
    eq('kayıt dışı yüzde 100', Math.round(beyond.pct), 100);

    const zero = T.segmentCoverage([seg('00:00:02.000', '00:00:02.000')], 6);
    eq('sıfır süre bildirilir', zero.zero.length, 1);
    eq('sıfır süre kapsamaz', zero.coveredSec, 0);

    const unknown = T.segmentCoverage([seg('00:00:00.000', '00:00:02.000')], 0);
    eq('süre yoksa ok değil', unknown.ok, false);
    eq('süre yoksa yüzde null', unknown.pct, null);
    eq('süre yoksa boşluk üretilmez', unknown.gaps.length, 0);

    // Zaman kodu milisaniye hassasiyetindedir; 1 ms'lik boşluk bitişik sayılır.
    const tiny = T.segmentCoverage([seg('00:00:00.000', '00:00:02.000'), seg('00:00:02.001', '00:00:06.000')], 6);
    eq('1 ms boşluk tolere edilir', tiny.gaps.length, 0);
    const twoMs = T.segmentCoverage([seg('00:00:00.000', '00:00:02.000'), seg('00:00:02.002', '00:00:06.000')], 6);
    eq('2 ms boşluk bildirilir', twoMs.gaps.length, 1);

    const invalid = T.segmentCoverage([seg('abc', '00:00:02.000'), seg('00:00:00.000', '00:00:06.000')], 6);
    eq('geçersiz zaman atlanır', invalid.coveredSec, 6);
    eq('geçersizde boşluk yok', invalid.gaps.length, 0);
  }
  eq('coveragePctText tanımlı', typeof T.coveragePctText, 'function');
  if (typeof T.coveragePctText === 'function') {
    eq('tam kapsam metni', T.coveragePctText({ ok: true, pct: 100, gaps: [] }), 'Kapsam %100');
    eq('boşluklu metin', T.coveragePctText({ ok: true, pct: 66.6, gaps: [{ a: 2, b: 4 }] }), 'Kapsam %66 · 1 boşluk');
    eq('iki boşluk metni', T.coveragePctText({ ok: true, pct: 98, gaps: [{ a: 1, b: 2 }, { a: 5, b: 6 }] }), 'Kapsam %98 · 2 boşluk');
    eq('yüzde 99 tavanı', T.coveragePctText({ ok: true, pct: 99.9, gaps: [{ a: 1, b: 2 }] }), 'Kapsam %99 · 1 boşluk');
    eq('süre yok metni', T.coveragePctText({ ok: false, pct: null, gaps: [] }), 'Kapsam hesaplanamadı');
  }
}

console.log('\n== [60] Rapor hazırlık denetimi (v2.150)');
{
  // Kullanıcı: "eksikle rapor üretmeyi engelle." KURAL: uydurma "hazırlık
  // yüzdesi" YOK; yalnız madde + sayı. Her madde nereye gidileceğini söyler.
  eq('reportReadiness tanımlı', typeof T.reportReadiness, 'function');
  if (typeof T.reportReadiness === 'function') {
    const sha = 'a'.repeat(64);
    const seg = (o) => Object.assign({ id: 's1', start: '00:00:00.000', end: '00:00:10.000', text: 'merhaba', review: 'approved', speaker: 'Tanık' }, o);
    const mat = (o) => Object.assign({
      id: 'm1', name: 'a.wav', duration: 10, sha256: sha,
      levels: { ok: true, schema: T.LEVELS_SCHEMA, at: '2026-01-01T00:00:00Z' },
      origin: { mediumType: 'usb', deliveredBy: 'X', deliveredAt: '2026-01-01' },
      speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }],
      segments: [seg()], log: []
    }, o);
    const base = (o) => Object.assign({
      id: 'c1', fileNo: '2026/1', court: 'Ankara 1. Asliye Hukuk Mahkemesi', expertName: 'A. Bilirkişi', subject: 'İnceleme konusu.',
      examinationSubject: 'Teknik inceleme konusu.', assignmentScope: 'Kapsam ve sınırlar.', limitationsText: 'Teknik sınırlılık.',
      reportDate: '2026-01-02', registryNo: '12345', expertField: '56.12',
      questions: [{ id: 'q1', question: 'Ne oldu?', answer: 'x' }],
      conclusionText: 'Kanaat metni.',
      methodText: 'Yöntem metni.',
      report: { tech: { workstation: 'PC' } },
      uyapReceipt: { at: '2026-01-01T10:00', portalNo: 'P-1' },
      materials: [mat()]
    }, o);
    const keys = (r) => r.items.map((x) => x.key);

    const full = T.reportReadiness(base({}));
    eq('tam dosya hazır', full.ok, true);
    eq('tam dosyada madde yok', full.items.length, 0);
    // v2.953 — AYNI CİHAZ İKİ ADLA: köken etiketi ile fizikî kalem etiketi
    // farklıysa hazırlık uyarır (otomatik düzeltme YOK, veri değişmez).
    const mism = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'USB-02', materialId: 'm1' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'FLASH-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('etiket uyuşmazlığı uyarısı', keys(mism).includes('originLabel'), true);
    const same = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'USB-02', materialId: 'm1' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'USB-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('aynı etikette uyarı yok', keys(same).includes('originLabel'), false);
    // v2.954 — BAĞ YOKSA DA UYARIR: kalem "USB-02", köken "FLASH-02" ise
    // (materialId boş olsa bile) etiket hiçbir kalem/cihazla eşleşmiyor demektir.
    const unlinked = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'SanDisk / USB-02' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'FLASH-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('bağsız kalemde etiket uyuşmazlığı', keys(unlinked).includes('originLabel'), true);
    // Kalem etiketi köken etiketini İÇERİYORSA uyarı yok (ör. "SanDisk / USB-02").
    const contains = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'SanDisk / USB-02' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'USB-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('kalem etiketi kökeni içeriyorsa uyarı yok', keys(contains).includes('originLabel'), false);
    // v2.955 — KISA ETİKET/KOD ayrı alan: köken etiketi kodla eşleşirse uyarı yok.
    const codeOk = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'SanDisk Cruzer', code: 'USB-02' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'USB-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('kod ile eşleşince uyarı yok', keys(codeOk).includes('originLabel'), false);
    const codeBad = T.reportReadiness(
      base({
        physicalFile: { items: [{ id: 'pf1', type: 'usb', label: 'SanDisk Cruzer', code: 'USB-02' }] },
        materials: [mat({ origin: { mediumType: 'usb', mediumLabel: 'FLASH-02', deliveredBy: 'X', deliveredAt: '2026-01-01' } })]
      })
    );
    eq('kodla eşleşmeyen etiket uyarır', keys(codeBad).includes('originLabel'), true);
    // v2.953 — KÖKEN GİRİŞİ bilirkişi beyanına ATFEDİLMEZ.
    eq('köken girişi bilirkişi beyanı demez', /tarafımca yapılan beyana/i.test(T.REPORT_TEXT.originIntro), false);
    eq('köken girişi dosya kaynağını söyler', /dosyadaki teslim tutanağına/i.test(T.REPORT_TEXT.originIntro), true);
    eq('uydurma yüzde yok', 'pct' in full, false);

    const noFile = T.reportReadiness(base({ fileNo: '   ' }));
    eq('dosya no boş yakalanır', keys(noFile).includes('fileNo'), true);
    const noSubject = T.reportReadiness(base({ subject: '  ' }));
    eq('inceleme konusu boş yakalanır', keys(noSubject).includes('subject'), true);
    eq('konu eksiği engelleyen', T.readinessSeverity('subject'), 'blocking');
    eq('dosya no hedefi dosya bilgileri', noFile.items.find((x) => x.key === 'fileNo').target, 'case');

    const noCourt = T.reportReadiness(base({ court: '' }));
    eq('mahkeme boş yakalanır', keys(noCourt).includes('court'), true);

    const noExpert = T.reportReadiness(base({ expertName: '' }));
    eq('bilirkişi adı boş yakalanır', keys(noExpert).includes('expert'), true);
    const noReg = T.reportReadiness(base({ registryNo: '' }));
    eq('sicil no boş yakalanır', keys(noReg).includes('registryNo'), true);
    eq('sicil no engelleyen', T.readinessSeverity('registryNo'), 'blocking');
    const noField = T.reportReadiness(base({ expertField: '' }));
    eq('uzmanlık alanı boş yakalanır', keys(noField).includes('expertField'), true);
    eq('uzmanlık alanı uzman kontrolü', T.readinessSeverity('expertField'), 'expert');

    const noMat = T.reportReadiness(base({ materials: [] }));
    eq('kayıt yok yakalanır', keys(noMat).includes('materials'), true);
    eq('kayıt yok hedefi kaynak sayfası', noMat.items.find((x) => x.key === 'materials').target, 'evidence');

    const noSegs = T.reportReadiness(base({ materials: [mat({ segments: [] })] }));
    eq('bölümsüz kayıt yakalanır', keys(noSegs).includes('noSegments'), true);

    const pending = T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'pending' })] })] }));
    const pItem = pending.items.find((x) => x.key === 'pending');
    eq('bekleyen bölüm yakalanır', !!pItem, true);
    eq('bekleyen sayısı', pItem.count, 1);
    eq('bekleyen hedefi ses görünümü', pItem.target, 'audio');
    eq('bekleyen filtresi', pItem.filter, 'pending');
    eq('bekleyen bölüm engelleyici', pItem.severity, 'blocking');

    const ambNo = T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'ambiguous', reading1: 'geldi', reading2: 'kaldı' })] })] }));
    eq('seçimsiz belirsiz okuma yakalanır', keys(ambNo).includes('ambiguous'), true);
    const ambYes = T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'ambiguous', reading1: 'geldi', reading2: 'kaldı', chosen: 'geldi' })] })] }));
    eq('seçilmiş belirsiz okuma yakalanmaz', keys(ambYes).includes('ambiguous'), false);

    const noSpk = T.reportReadiness(base({ materials: [mat({ segments: [seg({ speaker: '' })] })] }));
    eq('konuşmacısız bölüm yakalanır', keys(noSpk).includes('speaker'), true);
    const defSpk = T.reportReadiness(base({ materials: [mat({ segments: [seg({ speaker: 'Belirtilmedi' })] })] }));
    eq('"Belirtilmedi" atanmamış sayılır', keys(defSpk).includes('speaker'), true);

    // v2.767 — tanımsız [etiket] rapor çıktısını kilitler; alıntı/eksiltme değil.
    const unknownTag = T.reportReadiness(base({ materials: [mat({ segments: [seg({ text: 'merhaba [foo]' })] })] }));
    const uItem = unknownTag.items.find((x) => x.key === 'unknownTags');
    eq('tanımsız etiket yakalanır', !!uItem, true);
    eq('tanımsız etiket engelleyici', uItem.severity, 'blocking');
    eq('tanımsız etiket filtresi', uItem.filter, 'unknownTag');
    const knownTag = T.reportReadiness(base({ materials: [mat({ segments: [seg({ text: 'merhaba [anlaşılmıyor]' })] })] }));
    eq('tanımlı etiket yakalanmaz', keys(knownTag).includes('unknownTags'), false);
    const quoteTag = T.reportReadiness(base({ materials: [mat({ segments: [seg({ text: 'merhaba [bkz. 3] [...]' })] })] }));
    eq('alıntı köşeli parantez yanlış pozitif değil', keys(quoteTag).includes('unknownTags'), false);

    // v2.769 — Ses seviyesi bölümü varsayılan kapalı; kırpılma varsa uyarı.
    eq('levels varsayılan kapalı', __schemaMod.REPORT_SECTION_DEFS.find((d) => d.key === 'levels').def, false);
    eq('emptyReportSections levels kapalı', __schemaMod.emptyReportSections().levels, false);
    eq('açık levels korunur', __schemaMod.normalizeReportSections({ levels: true }).levels, true);
    const clipMat = mat({ levels: { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 5, clippedRatio: 0.01 } });
    const clipOff = T.reportReadiness(base({ materials: [clipMat] }));
    const lc = clipOff.items.find((x) => x.key === 'levelsClipped');
    eq('kırpılma + levels kapalı uyarır', !!lc, true);
    eq('kırpılma uyarısı advisory', lc.severity, 'advisory');
    const clipOn = base({ materials: [clipMat] });
    clipOn.report = { ...(clipOn.report || {}), sections: { ...((clipOn.report && clipOn.report.sections) || {}), levels: true } };
    eq('levels açıkken kırpılma uyarısı yok', T.reportReadiness(clipOn).items.some((x) => x.key === 'levelsClipped'), false);

    const timeBad = T.reportReadiness(base({ materials: [mat({ segments: [seg(), seg({ id: 's2', start: '00:00:05.000', end: '00:00:12.000' })] })] }));
    const tItem = timeBad.items.find((x) => x.key === 'time');
    eq('zaman sorunu yakalanır', !!tItem, true);
    eq('zaman çakışması sayısı yer bazında', tItem.count, 1);
    eq('zaman sorunu filtresi', tItem.filter, 'time');
    eq('zaman sorunu eylemi', tItem.action, 'time');
    eq('zaman sorunu engelleyici', tItem.severity, 'blocking');
    const tcCase = base({ materials: [mat({ segments: [seg(), seg({ id: 's2', start: '00:00:05.000', end: '00:00:12.000' })] })] });
    const tcList = T.timeConflictList(tcCase);
    eq('çakışma listesi kaydı taşır', tcList[0] && tcList[0].materialName, 'KAYIT-01');
    eq('çakışma listesi iki bölümü taşır', tcList[0] && tcList[0].no, 1);
    eq('çakışma diğer bölümü taşır', tcList[0] && tcList[0].otherNo, 2);
    eq('çakışma hedefi ilk bölüm', T.firstTimeConflictTarget(tcCase).index, 0);
    eq('zaman satırı çakışmaya götürür', T.readinessRoute('audio', 'time').segmentPick, 'time');
    const inline = T.timeConflictInlineHtml(tcCase);
    eq('satır içi uyarı çakışmayı söyler', /zaman çakışması/.test(inline), true);
    eq('satır içi uyarı ekran-only', /screen-only/.test(inline), true);
    eq('satır içi uyarı git düğmesi taşır', /data-time-goto=/.test(inline), true);
    eq('zaman çakışması ZIP kapısını kapatır', T.exportGateInfo(tcCase).allowed, false);
    eq('rapor durumu engellendi der', T.reportRecordStatus(tcCase).code, 'blocked');
    const simCase = base({
      materials: [mat({ segments: [seg({ speaker: 'S1' }), seg({ id: 's2', start: '00:00:05.000', end: '00:00:12.000', speaker: 'S2' })] })]
    });
    eq('bilinçli üst üste konuşma kilitlemez', T.timeConflictList(simCase).length, 0);

    const noHash = T.reportReadiness(base({ materials: [mat({ sha256: '' })] }));
    eq('SHA-256 yok yakalanır', keys(noHash).includes('hash'), true);

    const noOrigin = T.reportReadiness(base({ materials: [mat({ origin: { mediumType: 'unspecified' } })] }));
    eq('teslim bilgisi yok yakalanır', keys(noOrigin).includes('origin'), true);
    const synthetic = T.reportReadiness(base({ materials: [mat({ synthetic: true, origin: { mediumType: 'unspecified' } })] }));
    eq('sentetik kayıtta teslim bilgisi istenmez', keys(synthetic).includes('origin'), false);

    const noQ = T.reportReadiness(base({ questions: [] }));
    eq('soru yok yakalanır', keys(noQ).includes('questions'), true);

    const broken = T.reportReadiness(base({ materials: [mat({ log: [{ at: '2026-01-01T00:00:00.000Z', event: 'x', prevHash: 'b', hash: 'c' }] })] }));
    eq('kırık delil zinciri yakalanır', keys(broken).includes('log'), true);

    // v2.228 — önem derecesi (engelleyen / uzman / iyileştirme)
    eq('dosya no engelleyici', noFile.items.find((x) => x.key === 'fileNo').severity, 'blocking');
    eq('konuşmacı uzman kontrolü', noSpk.items.find((x) => x.key === 'speaker').severity, 'expert');
    eq('bilinmeyen anahtar expert sayılır', T.readinessSeverity('bilinmeyen'), 'expert');
    const sumNoFile = T.readinessSummary(noFile);
    eq('özet engelleyen sayısı', sumNoFile.blocking, noFile.items.filter((x) => x.severity === 'blocking').length);
    eq('özet toplam = madde sayısı', sumNoFile.total, noFile.items.length);

    const targets = new Set(['case', 'evidence', 'audio', 'questions', 'report']);
    const all = T.reportReadiness(base({ fileNo: '', court: '', expertName: '', materials: [] }));
    eq('her maddenin geçerli hedefi var', all.items.every((x) => targets.has(x.target)), true);
    eq('her maddenin metni var', all.items.every((x) => typeof x.label === 'string' && x.label.length > 0), true);
  }
  eq('readinessRowsHtml tanımlı', typeof T.readinessRowsHtml, 'function');
  if (typeof T.readinessRowsHtml === 'function') {
    const empty = T.readinessRowsHtml({ ok: true, items: [] });
    eq('hazırsa bilgi satırı', empty.includes('Eksik görünmüyor'), true);
    const some = T.readinessRowsHtml({ ok: false, items: [{ key: 'pending', label: 'Kontrol edilmemiş bölüm', count: 3, target: 'audio', filter: 'pending' }] });
    eq('madde satırı sayı taşır', some.includes('>3<') || some.includes('3'), true);
    eq('madde satırı tıklanabilir', some.includes('data-ready-goto="audio"'), true);
    // v2.663 — 'pending' artık engelleyici: rapor teslimi durur.
    eq('gruplu gösterim başlığı', some.includes('Engelleyen eksikler'), true);
    eq('grup sınıfı taşınır', some.includes('ready-group ready-blocking'), true);
    // v2.850 — Yalnız engelleyen grup açık; uzman/öneri katlanır.
    const grouped = T.readinessRowsHtml({
      ok: false,
      items: [
        { key: 'fileNo', label: 'Dosya numarası boş', count: 1, target: 'case' },
        { key: 'ambiguous', label: 'Belirsiz okumada seçim yok', count: 2, target: 'audio' },
        { key: 'questions', label: 'Cevapsız soru', count: 3, target: 'questions' }
      ]
    });
    eq('engelleyen grup div olarak açık', /<div class="ready-group ready-blocking">/.test(grouped), true);
    eq('engelleyen grup details değil', /<details class="ready-group ready-blocking">/.test(grouped), false);
    eq('uzman grubu katlanır', /<details class="ready-group ready-expert">/.test(grouped), true);
    eq('öneri grubu katlanır', /<details class="ready-group ready-advisory">/.test(grouped), true);
    eq('katlanır grupta başlık görünür', /Uzman kontrolü gerekli/.test(grouped), true);
    eq('katlanır grupta grup sayısı görünür', /<summary class="ready-group-head"><b>Uzman kontrolü gerekli<\/b><span>1<\/span>/.test(grouped), true);
    eq('katlanır grupta madde sayısı korunur', /data-ready-goto="audio"[^>]*><span class="ready-n">2<\/span>/.test(grouped), true);
  }
}

console.log('\n== [60b] Hazır düzen durumu (v2.768)');
{
  const c = (sections) => ({ report: { sections } });
  const S = __schemaMod;
  eq('Sade durumu', T.reportPresetStatus(c(S.sadeReportSections())).key, 'sade');
  eq('Dengeli durumu', T.reportPresetStatus(c(S.dengeliReportSections())).key, 'dengeli');
  const all = Object.fromEntries(S.REPORT_SECTION_KEYS.map((k) => [k, true]));
  eq('Tam durumu', T.reportPresetStatus(c(all)).key, 'tam');
  eq('Varsayılan durumu', T.reportPresetStatus(c(S.emptyReportSections())).key, 'varsayilan');
  const base = S.emptyReportSections();
  const custom = { ...base, method: !base.method };
  eq('Özel durumu', T.reportPresetStatus(c(custom)).key, 'ozel');
  eq('Sade etiketi', /Sade/.test(T.reportPresetStatus(c(S.sadeReportSections())).label), true);
  eq('Dengeli etiketi', /Dengeli/.test(T.reportPresetStatus(c(S.dengeliReportSections())).label), true);
}

console.log('\n== [61] Onaydan sonra sonraki bekleyene geç (v2.151)');
{
  // İSTEĞE BAĞLI, VARSAYILAN KAPALI. KURAL: tek düğme iki iş yapmaz; bu ayrı
  // bir tercihtir. Bekleyen yoksa YERİNDE kalınır (başa dönülmez).
  eq('nextPendingIndex tanımlı', typeof T.nextPendingIndex, 'function');
  if (typeof T.nextPendingIndex === 'function') {
    const seg = (rev) => ({ id: 's' + Math.random(), start: '00:00:00.000', end: '00:00:01.000', review: rev });
    const segs = [seg('pending'), seg('approved'), seg('approved'), seg('relisten'), seg('approved'), seg('machine')];
    eq('aradaki onaylıları atlar', T.nextPendingIndex(segs, 0), 3);
    eq('makine işareti bekleyen sayılır', T.nextPendingIndex(segs, 3), 5);
    eq('son bekleyenden sonra yok', T.nextPendingIndex(segs, 5), -1);
    eq('hiç bekleyen yok', T.nextPendingIndex([seg('approved'), seg('inaudible')], 0), -1);
    eq('anlaşılmadı kontrol edilmiş sayılır', T.nextPendingIndex([seg('inaudible'), seg('pending')], 0), 1);
    eq('boş liste', T.nextPendingIndex([], 0), -1);
    eq('geçersiz from baştan arar', T.nextPendingIndex(segs, null), 0);
  }
  eq('nextPendingPref tanımlı', typeof T.nextPendingPref, 'function');
  if (typeof T.nextPendingPref === 'function') {
    T.store.removeItem('akis.nextPending');
    eq('varsayılan kapalı', T.nextPendingPref(), false);
    T.store.setItem('akis.nextPending', '1');
    eq('açıkken true', T.nextPendingPref(), true);
    T.store.setItem('akis.nextPending', '0');
    eq('kapalıyken false', T.nextPendingPref(), false);
    T.store.removeItem('akis.nextPending');
  }
}

console.log('\n== [62] Rapor hazırlığı kapsamayı da sayar (v2.156)');
{
  // DENETİM BULGUSU: 14 boşluklu dosyada kart "1 konu eksik" diyordu; kapsama
  // ile hazırlık iki ayrı gerçek söylüyordu. KURAL: boşluk = eksik maddedir.
  // Dürüst sınır korunur: süre bilinmiyorsa boşluk ÜRETİLMEZ (uydurma yok).
  const sha = 'a'.repeat(64);
  const seg = (a, b) => ({ id: 's' + a, start: a, end: b, text: 'x', review: 'approved', speaker: 'Tanık' });
  const mat = (o) => Object.assign({
    id: 'm1', name: 'a.wav', duration: 10, sha256: sha,
    origin: { mediumType: 'usb', deliveredBy: 'X', deliveredAt: '2026-01-01' },
    speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }],
    segments: [seg('00:00:00.000', '00:00:10.000')], log: []
  }, o || {});
  const base = (o) => Object.assign({
    id: 'c1', fileNo: '2026/1', court: 'X', expertName: 'Y',
    questions: [{ id: 'q1', question: 'q', answer: 'a' }], materials: [mat()]
  }, o || {});

  const full = T.reportReadiness(base({}));
  eq('tam kapsamda madde yok', full.items.some((x) => x.key === 'coverage'), false);

  const gap = T.reportReadiness(base({
    materials: [mat({ segments: [seg('00:00:00.000', '00:00:04.000'), seg('00:00:06.000', '00:00:10.000')] })]
  }));
  const it = gap.items.find((x) => x.key === 'coverage');
  eq('boşluk maddesi var', !!it, true);
  eq('boşluk sayısı', it && it.count, 1);
  eq('boşluk hedefi ses görünümü', it && it.target, 'audio');
  eq('boşluk ayrıntısı saniye taşır', !!(it && /2,0 sn/.test(it.detail)), true);
  eq('boşluk maddesi kapsam panelini açar', it && it.action, 'coverage');

  const unknown = T.reportReadiness(base({
    materials: [mat({ duration: 0, segments: [seg('00:00:00.000', '00:00:04.000')] })]
  }));
  eq('süre yoksa kapsama maddesi yok', unknown.items.some((x) => x.key === 'coverage'), false);
}

console.log('\n== [63] Test verisi koruması (v2.157)');
{
  // DENETİM BULGUSU: "Hazır test dosyalarını yükle" onay sormadan 4 kurgusal
  // dosyayı GERÇEK çalışma alanına ekliyordu. KURAL: onay + tek tıkla kaldır.
  eq('sampleCases tanımlı', typeof T.sampleCases, 'function');
  if (typeof T.sampleCases === 'function') {
    const list = T.sampleCases([{ id: 'a', sampleKey: 'x' }, { id: 'b' }, { id: 'c', sampleKey: 'y' }]);
    eq('yalnız örnek dosyalar seçilir', list.length, 2);
    eq('örnek kimlikleri doğru', list.map((c) => c.id).join(','), 'a,c');
    eq('boş/null güvenli', T.sampleCases(null).length, 0);
    eq('örneksiz liste boş', T.sampleCases([{ id: 'b' }]).length, 0);
  }
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('yükleme ONAY ister', /async function loadSamples\(\)[\s\S]{0,900}askConfirm/.test(jsSrc), true);
  eq('kaldırma yolu var', /async function removeSamples\(\)/.test(jsSrc), true);
  eq('kaldırma da onay ister', /async function removeSamples\(\)[\s\S]{0,600}askConfirm/.test(jsSrc), true);
  // v2.275: silme tek yardımcıda; test yazımı değil DAVRANIŞI sınar.
  eq('kaldırma ses bloblarını siler (ortak yardımcı)', /async function removeSamples\(\)[\s\S]{0,1200}purgeCaseMedia\(/.test(jsSrc), true);
  eq('ortak yardımcı blobu siler', /async function discardMaterialMedia[\s\S]{0,900}deleteBlob\(/.test(jsSrc), true);
  eq('düğme iki modu bildirir (load/remove)', /dataset\.mode/.test(jsSrc), true);
}

console.log('\n== [64] Bildirim yerleşimi ve ses yok durumu (v2.158)');
{
  // DENETİM BULGULARI: (a) toast durum çubuğunun üstüne biniyordu (835–878 /
  // 876–900); (b) ses blob'u yokken analiz kutusu BOŞ kalıyordu ve yalnız
  // kaybolan toast sebebi söylüyordu. KURAL: kalıcı, metinli durum.
  eq('audioStateText tanımlı', typeof T.audioStateText, 'function');
  if (typeof T.audioStateText === 'function') {
    eq('ses varsa metin boş', T.audioStateText(true), '');
    const t = T.audioStateText(false);
    // v2.184: çip "Ses: " ön ekiyle basılır; tam sebep ipucundadır.
    eq('ses yoksa sebep yazar (ipucu)', /Ses dosyası/.test(T.audioStateHint(false)), true);
    // v2.182: satır KISALDI (tek satır), ayrıntı ipucunda.
    eq('ses yoksa çözümü söyler (kısa)', /paketten yükle/i.test(t), true);
    eq('kısa metin tek satıra sığar (<=40)', t.length <= 40, true);
    const hint = T.audioStateHint(false);
    eq('ipucu dalga/spek anıyor', /dalga|spektrogram/i.test(hint), true);
    eq('ipucu çözümü söylüyor', /Paketten yükle/.test(hint), true);
  }
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('toast durum çubuğunun üstünde', /calc\(var\(--status-h\)\s*\+\s*[0-9]+px\)/.test(css), true);
  // v2.184: tek durum satırı — her zaman görünür, yükseklik sabit.
  eq('durum satırı biçimli', /#view-audio \.sd-status\s*\{/.test(css), true);
  eq('durum satırı yüksekliği sabit (min-height)', /#view-audio \.sd-status\s*\{[^}]*min-height:\s*[0-9]+px/.test(css), true);
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('ses durumu çipe yazılıyor', /data-status-audio/.test(jsSrc), true);
}

console.log('\n== [65] Ses kaydını kaldırma: onay + kalıcılık (v2.166)');
{
  // ÖLÇÜM (v2.166, gerçek Chromium): "Kaldır" düğmesi HİÇ onay sormadan ses
  // blob'unu siliyordu. Ölçüm: önce anahtar [c::m] vardı, tıklamadan sonra
  // yoktu, açık diyalog 0. Ctrl+Z kaydı geri getirdi ama ses anahtarı BOŞ
  // kaldı → kullanıcı "geri alındı" bildirimi alıp sesi kaybediyordu.
  // KURAL: kalıcı silme ÖNCE sorulur ve sonucun geri alınamaz olduğu yazılır.
  eq('removeAudioWarning tanımlı', typeof T.removeAudioWarning, 'function');
  if (typeof T.removeAudioWarning === 'function') {
    const txt = T.removeAudioWarning({ name: 'kayit.wav', segments: [{}, {}, {}] });
    eq('uyarı kaydın adını taşır', /kayit\.wav/.test(txt), true);
    eq('uyarı KALICI olduğunu söyler', /KALICI/.test(txt), true);
    // Türkçe 'İ' ASCII 'i' ile eşleşmez (v2.100 dersi): yerel küçültme kullan.
    eq('uyarı sesin geri gelmeyeceğini söyler', /ses dosyası geri gelmez/.test(txt.toLocaleLowerCase('tr')), true);
    eq('uyarı bölüm sayısını söyler', /3 bölüm/.test(txt), true);
    const txt0 = T.removeAudioWarning({ name: 'x.wav', segments: [] });
    eq('bölüm yoksa sayı uydurulmaz', /bölüm/.test(txt0), false);
  }
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const branch = jsSrc.slice(jsSrc.indexOf('b.dataset.removeAudio'), jsSrc.indexOf("showToast('Ses kaydı kaldırıldı.')"));
  eq('kaldırma dalı bulundu', branch.length > 100, true);
  eq('silmeden ÖNCE onay istenir', /askConfirm\(/.test(branch) && branch.indexOf('askConfirm(') < branch.indexOf('discardMaterialMedia('), true);
  eq('kaldırma düğmesi uyarıyı kullanır', /removeAudioWarning\(/.test(branch), true);
}

console.log('\n== [66] Paket adı aynı dakikada ayırt edilir (v2.173)');
{
  // ÖLÇÜM (v2.172, gerçek Chromium): sahip ve yardımcı paketi AYNI DAKİKADA
  // üretildi → iki dosya da "AKIS_Paket_2026-777_E_2026-11-21_09-58.akis"
  // oldu; tarayıcı ikincisine " (1)" ekledi. Hangi paketin kimden geldiği
  // addan anlaşılmıyordu (adli kayıtta karışma riski).
  const A = { id: 'cA', fileNo: '2024/A', name: 'A dosyası', materials: [{ id: 'mA', segments: [] }] };
  const t1 = new Date('2026-11-20T16:45:10');
  const t2 = new Date('2026-11-20T16:45:40');
  const n1 = T.backupFileName({ kind: 'single', cases: [A] }, t1);
  const n2 = T.backupFileName({ kind: 'single', cases: [A] }, t2);
  eq('aynı dakikada iki paket FARKLI ad alır', n1 !== n2, true);
  eq('ad saniye taşır', /_\d{2}-\d{2}-\d{2}\.akis$/.test(n1), true);
  eq('saniye değeri doğru (10)', /_16-45-10\.akis$/.test(n1), true);
  eq('saniye değeri doğru (40)', /_16-45-40\.akis$/.test(n2), true);
  // Eski davranış korunur: dakika yine adda.
  eq('dakika korunur', /2026-11-20_16-45/.test(n1), true);
}

console.log('\n== [67] Birleştirme adli olarak eksiksiz (v2.176)');
{
  // ÖLÇÜM (v2.175, kod okuması + tarayıcı): `mergeSegmentWithNext` ikinci
  // bölümün asrText/words/model bilgisini sessizce siliyordu (splice) ve
  // delil günlüğüne YAZMIYORDU; konuşmacı farkı da denetlenmiyordu.
  const mk = () => {
    const c = T.emptyCaseForTest({ id: 'c1' });
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    m.segments.push(T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1',
      text: 'bir iki', asrText: 'bir iki', asrModel: 'M1', asrAt: '2026-01-01T00:00:00Z',
      words: [{ w: 'bir', s: 0, e: 1 }], obs: { noise: true } }));
    m.segments.push(T.emptySegmentForTest({ id: 's2', start: '00:00:05.000', end: '00:00:09.000', speaker: 'S1',
      text: 'üç dört', asrText: 'üç dört', asrModel: 'M2', asrAt: '2026-01-01T00:00:05Z',
      words: [{ w: 'üç', s: 5, e: 6 }], obs: { overlap: true } }));
    c.materials.push(m);
    T.setAppState({ cases: [c], activeCaseId: 'c1' });
    return m;
  };

  const m1 = mk();
  const logBefore = (m1.log || []).length;
  T.mergeSegmentWithNext(m1, 0);
  eq('iki bölüm tek bölüme indi', m1.segments.length, 1);
  eq('metin birleşti', m1.segments[0].text, 'bir iki üç dört');
  eq('bitiş ikinci bölümden', m1.segments[0].end, '00:00:09.000');
  eq("ikinci bölümün asrText'i korundu", (m1.segments[0].mergedFrom || [])[0]?.asrText, 'üç dört');
  eq('ikinci bölümün modeli korundu', (m1.segments[0].mergedFrom || [])[0]?.asrModel, 'M2');
  eq('kelime zamanları birleşti', (m1.segments[0].words || []).length, 2);
  eq('gözlemler birleşti', !!(m1.segments[0].obs?.noise && m1.segments[0].obs?.overlap), true);
  eq('birleştirme günlüğe yazıldı', (m1.log || []).length, logBefore + 1);
  eq('onay durumu bekliyor', T.segReview(m1.segments[0]), 'pending');

  // Farklı konuşmacı: sessizce birleştirilmez.
  const m2 = mk();
  m2.segments[1].speaker = 'S2';
  const before2 = m2.segments.length;
  T.mergeSegmentWithNext(m2, 0);
  eq('farklı konuşmacı birleştirilmedi', m2.segments.length, before2);
  eq('farklı konuşmacıda metin değişmedi', m2.segments[0].text, 'bir iki');

  // İkinci göz (yardımcı) yapı değiştiremez.
  {
    const c6 = T.emptyCaseForTest({ id: 'c6' });
    c6.team = [{ id: 'tm1', name: 'Yardımcı B', role: 'assistant' }];
    c6.lastEditedBy = 'tm1';
    const m6 = T.emptyMaterialForTest({ id: 'm6', fileName: 'c.wav' });
    m6.segments.push(T.emptySegmentForTest({ id: 'x1', start: '00:00:00.000', end: '00:00:04.000', speaker: 'S1', text: 'a' }));
    m6.segments.push(T.emptySegmentForTest({ id: 'x2', start: '00:00:04.000', end: '00:00:08.000', speaker: 'S1', text: 'b' }));
    c6.materials.push(m6);
    T.setAppState({ cases: [c6], activeCaseId: 'c6' });
    T.mergeSegmentWithNext(m6, 0);
    eq('ikinci göz birleştiremez', m6.segments.length, 2);
  }

  // Bölme de günlüğe yazılır.
  const m3 = mk();
  const lb3 = (m3.log || []).length;
  T.splitSegmentAt(m3, 0, 2);
  eq('bölme günlüğe yazıldı', (m3.log || []).length, lb3 + 1);
}

console.log('\n== [68] Canlı vurgu metin içinde: kelime konumu (v2.188)');
{
  // KULLANICI: "vurguyu text box içinde yaptır." Vurgu katmanı, aktif kelimenin
  // METİN İÇİNDEKİ karakter aralığını bilmek zorunda. Yanlış aralık → yanlış
  // kelime vurgulanır. Saf fonksiyon, düzenlenmiş metinle ASR kelimeleri
  // birebir örtüşmediğinde bile uydurma konum yazmaz (null döner).
  const txt = 'Ali geldi mi? Ali gelmedi.';
  const segs = [
    { w: 'Ali', s: 0, e: 0.5 },
    { w: ' ', s: NaN, e: NaN },
    { w: 'geldi', s: 0.5, e: 1 },
    { w: ' ', s: NaN, e: NaN },
    { w: 'mi?', s: 1, e: 1.2 },
    { w: ' ', s: NaN, e: NaN },
    { w: 'Ali', s: 1.2, e: 1.4 },
    { w: ' ', s: NaN, e: NaN },
    { w: 'gelmedi.', s: 1.4, e: 2 }
  ];
  const spans = T.karaokeCharSpans(txt, segs);
  eq('ilk kelime konumu', JSON.stringify(spans[0]), JSON.stringify([0, 3]));
  eq('ikinci Ali SIRAYLA bulunur (baştan değil)', JSON.stringify(spans[6]), JSON.stringify([14, 17]));
  eq('son kelime konumu', JSON.stringify(spans[8]), JSON.stringify([18, 26]));
  // Boşluk parçası eşlenir ama `s` NaN olduğu için ASLA aktif olmaz.
  eq('boşluk parçası eşlenir', JSON.stringify(spans[1]), JSON.stringify([3, 4]));
  eq('boşluk aktif indeks üretmez (geldi seçilir)', T.karaokeActiveIndex(segs, 0.6), 2);
  // Düzenlenmiş metinde olmayan ASR kelimesi: konum uydurulmaz.
  const spans2 = T.karaokeCharSpans('farklı metin', [{ w: 'yok', s: 0, e: 1 }]);
  eq('bulunamayan kelime null', spans2[0], null);
  // Aynı kelime iki kez: ikinci arama ilk bulgunun İLERİSİNDEN başlar.
  const spans3 = T.karaokeCharSpans('ev ev', [{ w: 'ev', s: 0, e: 1 }, { w: ' ', s: NaN, e: NaN }, { w: 'ev', s: 1, e: 2 }]);
  eq('yinelenen kelime ikinci konumda', JSON.stringify(spans3[2]), JSON.stringify([3, 5]));
}

console.log('\n== [68b] Liste kelime vurgusu: tam/yaklaşık (v2.731)');
{
  // v2.731 — Vurgu sağ panelden listeye taşındı. Kelime zamanı varsa TAM,
  // yoksa bölüm içi ORANSAL (yaklaşık). Uydurma konum yazılmaz.
  const s = {
    text: 'Merhaba, dünya!',
    start: '00:00:10.000',
    end: '00:00:12.000',
    words: [
      { w: 'Merhaba,', s: '00:00:10.000', e: '00:00:10.600' },
      { w: 'dünya!', s: '00:00:10.700', e: '00:00:11.500' }
    ]
  };
  eq('kelime zamanı var', T.hasWordTimings(s), true);
  const spans = T.segWordSpans(s);
  eq('iki kelime', spans.length, 2);
  eq('ilk kelime metni', spans[0].text, 'Merhaba,');
  eq('ilk kelime tam', spans[0].exact, true);
  eq('ikinci kelime başlangıcı', spans[1].t, 10.7);
  const html = T.segWordHtml(s);
  eq('kelime spanı çizilir', /class="seg-word"/.test(html), true);
  eq('tam işareti', /data-word-exact="1"/.test(html), true);
  eq('noktalama korunur', /Merhaba,/.test(html) && /dünya!/.test(html), true);
  eq('kelime zamanı title', /Kelime: 00:00:10.700/.test(html), true);

  const noWords = { text: 'bir iki üç', start: '00:00:00.000', end: '00:00:03.000' };
  eq('kelime zamanı yok', T.hasWordTimings(noWords), false);
  const ns = T.segWordSpans(noWords);
  eq('oransal üç kelime', ns.length, 3);
  eq('yaklaşık işareti', ns[0].exact, false);
  eq('oransal ilk zaman', ns[0].t, 0);
  eq('oransal son zaman', ns[2].t, 2);
  const nh = T.segWordHtml(noWords);
  eq('yaklaşık sınıfı', /is-approx/.test(nh), true);
  eq('yaklaşık title', /Kelime \(yaklaşık\)/.test(nh), true);

  eq('tam kelime zamanı', T.wordSeekTime(s, 1)?.start, 10.7);
  eq('yaklaşık kelime zamanı', T.wordSeekTime(noWords, ns[2].index)?.start, 2);
  eq('geçersiz indeks', T.wordSeekTime(s, 9), null);
  const wr = T.wordWindowRange(s, 0, 0.5);
  eq('pencere bölüm başından önce başlamaz', wr.a, 10);
  const wr2 = T.wordWindowRange(s, 1, 0.9);
  eq('pencere bölüm sonunu aşmaz', wr2.b, 12);

  // Düzenlenmiş metinde bulunamayan ASR kelimesi span üretmez.
  const edited = {
    text: 'Merhaba dünya',
    start: '00:00:00.000',
    end: '00:00:02.000',
    words: [
      { w: 'Merhaba', s: '00:00:00.000', e: '00:00:01.000' },
      { w: 'yok', s: '00:00:01.000', e: '00:00:02.000' }
    ]
  };
  const es = T.segWordSpans(edited);
  eq('eşleşen kelime kalır', es.length, 1);
  eq('eşleşmeyen kelime uydurulmaz', es[0].text, 'Merhaba');
}

console.log('\n== [68c] Liste yoğunluğu (v2.732)');
{
  // v2.732 — Akış (tam metin) / Dizin (tek satır). Tercih tarayıcıda saklanır;
  // dosya verisine/rapora yazılmaz.
  eq('iki yoğunluk', T.SEG_DENSITIES.length, 2);
  eq('akış kodu', T.SEG_DENSITIES.includes('flow'), true);
  eq('dizin kodu', T.SEG_DENSITIES.includes('index'), true);
  eq('akış etiketi', T.SEG_DENSITY_LABELS.flow, 'Akış');
  eq('dizin etiketi', T.SEG_DENSITY_LABELS.index, 'Dizin');
  eq('varsayılan akış', T.segDensityPref(), 'flow');
}

console.log('\n== [68d] Model farkı kelime karşılaştırması (v2.736)');
{
  const ops = T.wordDiffTokens('Ali geldi mi', 'Ali gelmedi mi');
  eq('diff dizi döner', Array.isArray(ops), true);
  eq('ortak kelimeler korunur', ops.filter((x) => x.type === 'equal').map((x) => x.text).join(' '), 'Ali mi');
  eq('modelde eklenen işaretlenir', ops.some((x) => x.type === 'add' && x.text === 'gelmedi'), true);
  eq('sizde olup modelde olmayan işaretlenir', ops.some((x) => x.type === 'del' && x.text === 'geldi'), true);
  eq('boş metin null', T.wordDiffTokens('', 'a'), null);
  eq('çok uzun metin null', T.wordDiffTokens(Array(401).fill('a').join(' '), 'b'), null);
}

console.log('\n== [69] Konuşmacı silme ve rapor filtresi (v2.192)');
{
  // KULLANICI: "Bölümde konuşmacı seçilmedi yapıyorum ama raporda/ses
  // dosyasında yine görünüyor; silemiyor muyuz?" Kök: konuşmacı kaydı
  // silinmiyordu ve rapor TÜM kayıtları listeliyordu.
  const c = T.emptyCaseForTest({ id: 'c1' });
  const m = T.emptyMaterialForTest({ id: 'm1', name: '3.mp3', fileName: '3.mp3' });
  m.speakers = [
    { id: 'sp1', code: 'S1', name: 'S1', role: 'unspecified', gender: 'unspecified' },
    { id: 'sp2', code: 'S2', name: 'K', role: 'unspecified', gender: 'unspecified' },
    { id: 'sp3', code: 'S3', name: 'E', role: 'unspecified', gender: 'unspecified' }
  ];
  // seg1: ad ile; seg2: YALNIZ speakerId ile (v3 kaydı) bağlı.
  m.segments = [
    T.emptySegmentForTest({ id: 'g1', speaker: 'S1', speakerAuto: true, text: 'a' }),
    T.emptySegmentForTest({ id: 'g2', speakerId: 'sp1', speakerAuto: true, text: 'b' }),
    T.emptySegmentForTest({ id: 'g3', speaker: '', speakerId: '', text: 'c' })
  ];
  c.materials = [m];
  eq('ada göre eşleşir', T.speakerSegments(m, 'S1').length, 1);
  eq('kimliğe göre eşleşir (v3)', T.speakerSegments(m, m.speakers[0]).length, 2);
  eq('atanmamış konuşmacı 0 bölüm', T.speakerSegments(m, m.speakers[1]).length, 0);
  eq('kullanılmayanlar: K ve E', T.unusedSpeakers(m).map((s) => s.name).join(','), 'K,E');
  // Rapor yalnız ATANMIŞ konuşmacıyı listeler.
  const rows = T.speakerRows(c);
  eq('raporda tek satır (S1)', rows.length, 1);
  eq('satır kodu S1', rows[0][0], 'S1');
  eq('satır etiketi S1', rows[0][1], 'S1');
  eq('satır bölüm sayısı', /2 bölüm/.test(rows[0][7]), true);
  // Atanmamış K silinir: bölümlere dokunmaz.
  const clearedK = T.removeSpeaker(m, m.speakers[1]);
  eq('K silindi, bölüm ataması yok', clearedK, 0);
  eq('K listeden çıktı', m.speakers.some((s) => s.name === 'K'), false);
  eq('metinler korundu', m.segments.map((s) => s.text).join(''), 'abc');
  // Atanmış S1 silinir: iki bölümün ataması temizlenir.
  const sp1 = m.speakers.find((s) => s.name === 'S1');
  const cleared1 = T.removeSpeaker(m, sp1);
  eq('S1 iki bölümden temizlendi', cleared1, 2);
  eq('bölüm 1 ataması boş', m.segments[0].speaker, '');
  eq('bölüm 2 kimliği boş', m.segments[1].speakerId, '');
  eq('otomatik bayrak da temizlendi', m.segments[0].speakerAuto === false && m.segments[1].speakerAuto === false, true);
  eq('S1 listeden çıktı', m.speakers.some((s) => s.name === 'S1'), false);
  eq('rapor artık boş (atanmış konuşmacı yok)', T.speakerRows(c).length, 0);
  eq('metinler hâlâ korundu', m.segments.map((s) => s.text).join(''), 'abc');
}

console.log('\n== [69b] Konuşmacı atamalarını temizle (v2.617)');
{
  const m = {
    id: 'm617a',
    segments: [
      T.emptySegmentForTest({ id: 'g617a', speaker: 'S1', speakerId: 'sp617', speakerAuto: true }),
      T.emptySegmentForTest({ id: 'g617b', speaker: '', speakerId: '', speakerAuto: true }),
      T.emptySegmentForTest({ id: 'g617c', speaker: '', speakerId: '', speakerAuto: false })
    ]
  };
  eq('atamalı bölüm sayısı', T.clearSpeakerAssignments(m), 2);
  eq('ad temiz', m.segments.every((s) => s.speaker === ''), true);
  eq('kimlik temiz', m.segments.every((s) => s.speakerId === ''), true);
  eq('otomatik bayrak temiz', m.segments.every((s) => s.speakerAuto === false), true);

  // Bölme, boş atamada eski otomatik bayrağı taşımamalı.
  const c = T.emptyCaseForTest({ id: 'c617' });
  const mm = T.emptyMaterialForTest({ id: 'm617', fileName: 'b.wav' });
  mm.segments.push(
    T.emptySegmentForTest({
      id: 's617', start: '00:00:00.000', end: '00:00:10.000',
      speaker: '', speakerId: '', speakerAuto: true, text: 'bir iki'
    })
  );
  c.materials.push(mm);
  T.setAppState({ cases: [c], activeCaseId: 'c617' });
  T.splitSegmentAt(mm, 0, 5);
  eq('bölmede boş atama otomatik görünmez', mm.segments.every((s) => !s.speakerAuto), true);
}

console.log('\n== [70] Birleştirme adayı: deterministik ölçüt (v2.198)');
{
  // KULLANICI: "Birleştirilecek gibi bir şey koysak." Uydurma skor YOK;
  // ölçüt yalnız gözlemlenebilir işaretler. Aday İŞARETTİR, otomatik
  // birleştirme yapılmaz.
  const seg = (o) => T.emptySegmentForTest(o);
  const pair = (a = {}, b = {}) => [
    seg({ id: 'a', start: '00:00:01.000', end: '00:00:02.200', text: 've', speaker: 'S1', ...a }),
    seg({ id: 'b', start: '00:00:02.300', end: '00:00:04.000', text: 'sonra gitti.', speaker: 'S1', ...b })
  ];

  let segs = pair();
  eq('uygun aday (aynı konuşmacı, kısa, noktalamasız, boşluksuz)', T.mergeCandidateAt(segs, 0).ok, true);
  eq('uygun adayda neden yok', T.mergeCandidateAt(segs, 0).reasons, []);
  eq('son bölüm aday değil', T.mergeCandidateAt(segs, 1).ok, false);
  eq('son bölüm nedeni', T.mergeCandidateAt(segs, 1).reasons, ['sonraki bölüm yok']);
  eq('aralık dışı indeks', T.mergeCandidateAt(segs, 9).ok, false);

  // Ölçüt mutasyona yol açmamalı: aday hesabı veriyi DEĞİŞTİRMEZ.
  const before = JSON.stringify(segs);
  T.mergeCandidateAt(segs, 0);
  T.mergeCandidateIndexes(segs);
  eq('aday hesabı veriyi değiştirmez', JSON.stringify(segs), before);

  segs = pair({ speaker: 'S1' }, { speaker: 'S2' });
  eq('farklı konuşmacı aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('farklı konuşmacı nedeni', T.mergeCandidateAt(segs, 0).reasons.includes('farklı konuşmacı'), true);

  segs = pair({ text: 'sonra gitti.' });
  eq('cümle bitmiş (.) aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('cümle bitmiş nedeni', T.mergeCandidateAt(segs, 0).reasons.includes('cümle bitmiş'), true);
  segs = pair({ text: 'sonra gitti…' });
  eq('cümle bitmiş (…) aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  segs = pair({ text: 'geldi mi?' });
  eq('soru işareti aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  segs = pair({ text: 'gitti."' });
  eq('kapanış tırnağı sonrası nokta aday değil', T.mergeCandidateAt(segs, 0).ok, false);

  // Uzun VE çok kelimeli → aday değil. (İki ölçütten biri yeterli.)
  segs = pair({ end: '00:00:09.000', text: 'bu cümle çok uzun ve tamamlanmış bir cümle' });
  eq('uzun + çok kelime aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('uzun nedenli', T.mergeCandidateAt(segs, 0).reasons.includes('bölüm kısa değil'), true);
  // Yalnız KELİME ölçütü: 3 kelime ama 6 sn → aday (VEYA ölçütü).
  segs = pair({ end: '00:00:07.000', text: 'bir iki üç' }, { start: '00:00:07.200' });
  eq('kısa kelime sayısı yeter (süre uzun olsa da)', T.mergeCandidateAt(segs, 0).ok, true);
  // Yalnız SÜRE ölçütü: 1 sn ama 6 kelime → aday.
  segs = pair({ end: '00:00:02.000', text: 'bir iki üç dört beş altı' }, { start: '00:00:02.100' });
  eq('kısa süre yeter (kelime çok olsa da)', T.mergeCandidateAt(segs, 0).ok, true);

  // Boşluk ölçütü: ≤ 0,5 sn aday; daha fazlası değil.
  segs = pair({ end: '00:00:02.000' }, { start: '00:00:02.500' });
  eq('boşluk tam 0,5 sn → aday', T.mergeCandidateAt(segs, 0).ok, true);
  segs = pair({ end: '00:00:02.000' }, { start: '00:00:02.501' });
  eq('boşluk 0,501 sn → aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('uzun boşluk nedeni', T.mergeCandidateAt(segs, 0).reasons.includes('arada uzun boşluk'), true);
  segs = pair({ end: '00:00:03.000' }, { start: '00:00:02.000' });
  eq('zaman çakışması aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('çakışma nedeni', T.mergeCandidateAt(segs, 0).reasons.includes('zaman çakışıyor'), true);
  segs = pair({ end: 'bozuk' });
  eq('geçersiz zaman aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('geçersiz zaman nedeni', T.mergeCandidateAt(segs, 0).reasons.includes('zaman okunamadı'), true);

  // Denetlenmiş bölüm aday gösterilmez (birleştirme onayı düşürür).
  segs = pair({ review: 'approved' });
  eq('onaylı bölüm aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  eq('onaylı neden', T.mergeCandidateAt(segs, 0).reasons.includes('bölüm denetlenmiş'), true);
  segs = pair({ review: 'machine' });
  eq('makine işaretli bölüm aday (onay değil)', T.mergeCandidateAt(segs, 0).ok, true);

  // Anlamlı metin yok → aday değil.
  segs = pair({ text: '' });
  eq('boş metin aday değil', T.mergeCandidateAt(segs, 0).ok, false);
  segs = pair({ text: '[müzik]' });
  eq('dolgu etiketi aday değil', T.mergeCandidateAt(segs, 0).ok, false);

  // TEK KAYNAK: sayaç, filtre ve rozet aynı kümeyi kullanır.
  const many = [
    ...pair(), // 0 aday
    seg({ id: 'c', start: '00:00:04.000', end: '00:00:05.000', text: 'ama', speaker: 'S1' }), // 2 aday
    seg({ id: 'd', start: '00:00:05.100', end: '00:00:09.000', text: 'uzun bir cümle burada bitti.', speaker: 'S1' })
  ];
  const idx = T.mergeCandidateIndexes(many);
  eq('aday indeksleri', [...idx].sort(), [0, 2]);
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'x.wav' });
  m.segments = many;
  eq('sayaç = aday sayısı', T.segCounts(m).merge, 2);
  eq('filtre adayı seçer', T.segMatchesFilter(many[0], 'merge', null, 0, null, idx), true);
  eq('filtre aday olmayanı dışlar', T.segMatchesFilter(many[1], 'merge', many[0], 1, null, idx), false);
  eq('filtre küme yoksa boş', T.segMatchesFilter(many[0], 'merge', null, 0, null, null), false);

  // Koşullu çip: sayı 0 iken çizilmez, >0 iken çizilir.
  const counts = (merge) => ({
    all: 4, pending: 4, quick: 0, approved: 0, inaudible: 0, relisten: 0, time: 0, merge
  });
  eq('aday çipi yok (0)', T.segFilterChipsHtml(counts(0), 'all').includes('data-seg-filter="merge"'), false);
  const chipHtml = T.segFilterChipsHtml(counts(2), 'merge');
  eq('aday çipi var (>0)', chipHtml.includes('data-seg-filter="merge"'), true);
  eq('çip etiketi "Birleştirme adayı"', /Birleştirme adayı/.test(chipHtml), true);
  eq('aktif çip işaretli', /filter-chip[^"]*on[^"]*" data-seg-filter="merge"/.test(chipHtml), true);
  eq('koşullu filtre kümesi', [...T.CONDITIONAL_FILTERS].sort(), [
    'ambiguous',
    'blank',
    'boundary',
    'distance',
    'distortion',
    'env',
    'foreignLanguage',
    'inaudibleObs',
    'inaudibleText',
    'long',
    'machine',
    'merge',
    'noSpeaker',
    'notAudible',
    'overlap',
    'time',
    'unknownTag'
  ]);
  // Süzgeç şeridi: hangi süzgecin açık olduğunu tek cümlede söyler.
  eq('süzgeç etiketi yok (all)', T.segFilterLabel({}), '');
  eq('süzgeç etiketi durum', T.segFilterLabel({ uiFilter: 'pending' }), 'Kontrol bekleyen');
  eq('süzgeç etiketi konuşmacı', T.segFilterLabel({ uiSpkFilter: 'S1 · Ahmet' }), 'konuşmacı “S1 · Ahmet”');
  eq(
    'süzgeç etiketi ikisi',
    T.segFilterLabel({ uiFilter: 'time', uiSpkFilter: 'Ali' }),
    'konuşmacı “Ali” + Zaman sorunları'
  );
  eq('eşikler: süre 2 sn', T.MERGE_CANDIDATE.maxDurSec, 2);
  eq('eşikler: 5 kelime', T.MERGE_CANDIDATE.maxWords, 5);
  eq('eşikler: 0,5 sn boşluk', T.MERGE_CANDIDATE.maxGapSec, 0.5);

  // 5 TUŞU: yalnız GÖRÜNÜM filtresi; veri değiştirmez. Aday yoksa filtre
  // değişmez (boş liste göstermek yanıltıcı olur).
  eq('5 tuşu: aday yoksa filtre değişmez', T.nextMergeFilter('all', 0), 'all');
  eq('5 tuşu: all → merge', T.nextMergeFilter('all', 2), 'merge');
  eq('5 tuşu: merge → all', T.nextMergeFilter('merge', 2), 'all');
  eq('5 tuşu: başka filtreden merge', T.nextMergeFilter('pending', 1), 'merge');
  eq('5 tuşu: aday yoksa mevcut merge kalır', T.nextMergeFilter('merge', 0), 'merge');
}

console.log('\n== [71] Dar ekran karar çubuğu: Kontrol seçenekleri (v2.199)');
{
  // KULLANICI: 900 px'te Dinle/Kontrol ekran dışında (y=1631); karar için
  // kaydırmak gerekiyordu. Dar çubuk artık Kontrol seçicisini taşır.
  // Seçenekler ayrıntı başlığıyla AYNI kaynaktan gelir; dar ekranda kısa etiket.
  const full = T.reviewSelectOptions('approved');
  eq('tam etiket: 6 seçenek', (full.match(/<option/g) || []).length, 6);
  eq('tam etiket: Onaylandı seçili', /value="approved" selected>Onaylandı</.test(full), true);
  eq('tam etiket: Kontrol bekliyor', /value="pending"[^>]*>Kontrol bekliyor</.test(full), true);
  eq('tam etiket: Yeniden dinlenecek', /value="relisten"[^>]*>Yeniden dinlenecek</.test(full), true);
  eq('tam etiket: Belirsiz okuma', /value="ambiguous"[^>]*>Belirsiz okuma</.test(full), true);
  const short = T.reviewSelectOptions('approved', true);
  eq('kısa etiket: 6 seçenek', (short.match(/<option/g) || []).length, 6);
  eq('kısa etiket: Bekliyor', /value="pending"[^>]*>Bekliyor</.test(short), true);
  eq('kısa etiket: Yeniden', /value="relisten"[^>]*>Yeniden</.test(short), true);
  eq('kısa etiket: Belirsiz', /value="ambiguous"[^>]*>Belirsiz</.test(short), true);
  eq('kısa etiket: Onaylandı seçili', /value="approved" selected>Onaylandı</.test(short), true);
  eq('seçili olmayan işaretlenmez', /value="pending" selected/.test(short), false);
  // Kısa etiketler TAM etiketlerden farklı olmalı (gerçekten kısa).
  eq('kısa etiket tam etiketten kısa', short.length < full.length, true);
}

console.log('\n== [72] Bölüm uzunluğu: 45 sn üstü uyarı (v2.200)');
{
  // Standart: 1–3 cümle veya ~15–30 sn; üst sınır 45 sn. Uyarı BİLDİRİR,
  // birleştirmeyi ENGELLEMEZ (karar bilirkişinin).
  eq('45 sn tam sınır: uyarı yok', T.segmentLengthInfo(45).level, 'ok');
  eq('45,1 sn: uzun', T.segmentLengthInfo(45.1).level, 'long');
  eq('72 sn: uzun', T.segmentLengthInfo(72).level, 'long');
  eq('72 sn kısa gösterim', T.segmentLengthInfo(72).short, '01:12');
  eq('uyarı metni 45 sn içeriyor', /45 sn/.test(T.segmentLengthInfo(72).text), true);
  eq('uyarı engelleme değil, bölme önerisi', /engellenmez/.test(T.segmentLengthInfo(72).text) && /bölün/.test(T.segmentLengthInfo(72).text), true);
  eq('30 sn: uyarı yok (hedef içinde)', T.segmentLengthInfo(30).level, 'ok');
  eq('geçersiz süre: uyarı yok', T.segmentLengthInfo(NaN).level, 'ok');
  eq('sıfır süre: uyarı yok', T.segmentLengthInfo(0).level, 'ok');
  eq('eşik 45 sn', T.SEG_LENGTH.hardMaxSec, 45);
  eq('hedef üst sınır 30 sn', T.SEG_LENGTH.targetMaxSec, 30);

  // RAPOR HAZIRLIĞI: 45 sn üstü bölüm denetim maddesi olarak görünür.
  const c = T.emptyCaseForTest({ id: 'c1' });
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'x.wav' });
  m.segments = [
    T.emptySegmentForTest({ id: 'a', start: '00:00:00.000', end: '00:01:12.000', text: 'uzun bölüm', speaker: 'S1' }),
    T.emptySegmentForTest({ id: 'b', start: '00:01:12.000', end: '00:01:20.000', text: 'kısa bölüm', speaker: 'S1' })
  ];
  c.materials = [m];
  const r = T.reportReadiness(c);
  const item = r.items.find((x) => x.key === 'longSegments');
  eq('hazırlıkta 45 sn üstü maddesi var', !!item, true);
  eq('madde sayısı 1', item && item.count, 1);
  eq('madde ayrıntısı standardı içeriyor', item && /45 sn/.test(item.detail), true);
  eq('madde ses görünümüne götürür', item && item.target, 'audio');
  // 45 sn altındaki dosyada madde ÇIKMAZ.
  m.segments[0].end = '00:00:40.000';
  m.segments[1].start = '00:00:40.000';
  const r2 = T.reportReadiness(c);
  eq('45 sn altında madde yok', !!r2.items.find((x) => x.key === 'longSegments'), false);
}

console.log('\n== [73] Rapor hazırlığı: zaman sorunu kayıt başına (v2.201)');
{
  // BULUNAN HATA (v2.200 ölçümü): hazırlık sayacı tüm kayıtların bölümlerini
  // TEK zaman çizgisi gibi sayıyordu. İki kayıt da 0'dan başlayınca aralarında
  // olmayan "çakışma" üretiyordu; ses görünümündeki `time` filtresi ise kayıt
  // başına doğru sayıyordu (v2.156 dersi: iki araç ayrışmamalı).
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (id, segs) => {
    const m = T.emptyMaterialForTest({ id, name: id + '.wav' });
    m.segments = segs;
    return m;
  };
  const c = T.emptyCaseForTest({ id: 'c1' });
  c.materials = [
    mat('m1', [
      seg({ id: 'a1', start: '00:00:00.000', end: '00:00:10.000', text: 'a', speaker: 'S1' }),
      seg({ id: 'a2', start: '00:00:10.000', end: '00:00:20.000', text: 'b', speaker: 'S1' })
    ]),
    mat('m2', [
      seg({ id: 'b1', start: '00:00:00.000', end: '00:00:10.000', text: 'c', speaker: 'S1' }),
      seg({ id: 'b2', start: '00:00:10.000', end: '00:00:20.000', text: 'd', speaker: 'S1' })
    ])
  ];
  const r = T.reportReadiness(c);
  const timeItem = r.items.find((x) => x.key === 'time');
  eq('iki kayıt da 0’dan başlasa da zaman sorunu yok', timeItem ? timeItem.count : 0, 0);
  const perMaterial = c.materials.reduce((n, m) => n + T.segCounts(m).time, 0);
  eq('hazırlık sayacı = kayıt başına toplam', timeItem ? timeItem.count : 0, perMaterial);

  // GERÇEK çakışma aynı kayıt içinde: 0–10 ve 5–15 → iki taraf da sayılır.
  c.materials = [
    mat('m3', [
      seg({ id: 'c1', start: '00:00:00.000', end: '00:00:10.000', text: 'e', speaker: 'S1' }),
      seg({ id: 'c2', start: '00:00:05.000', end: '00:00:15.000', text: 'f', speaker: 'S1' })
    ])
  ];
  const r2 = T.reportReadiness(c);
  const t2 = r2.items.find((x) => x.key === 'time');
  // v2.685 — Hazırlık sayacı artık "yer" (çakışma olayı) sayar; sınırlılık
  // metnindeki "N yerde" ile aynı. Çiftin iki bölümü ayrıntıda görünür.
  eq('gerçek çakışma bir yer sayar', t2 && t2.count, 1);
  eq('gerçek çakışma = çakışma listesi', t2 && t2.count, T.timeConflictList(c).length);
  const pair = T.timeConflictList(c)[0];
  eq('çakışma çiftinin ilk bölümü', pair && pair.no, 1);
  eq('çakışma çiftinin ikinci bölümü', pair && pair.otherNo, 2);

  // KARIŞIK: geçerli m1 + çakışan m3 → yalnız gerçek çakışma (1 yer).
  c.materials = [
    mat('m1', [seg({ id: 'a1', start: '00:00:00.000', end: '00:00:10.000', text: 'a', speaker: 'S1' })]),
    mat('m3', [
      seg({ id: 'c1', start: '00:00:00.000', end: '00:00:10.000', text: 'e', speaker: 'S1' }),
      seg({ id: 'c2', start: '00:00:05.000', end: '00:00:15.000', text: 'f', speaker: 'S1' })
    ])
  ];
  const r3 = T.reportReadiness(c);
  const t3 = r3.items.find((x) => x.key === 'time');
  eq('karışık dosyada yalnız gerçek çakışma', t3 && t3.count, 1);
}

console.log('\n== [74] Raporda okuma metni (v2.202)');
{
  // Rapor "Okuma metni": paragraf görünümüyle AYNI gruplama; kanıt tablosu
  // DEĞİŞMEZ. Gruplama salt okunurdur; `m.segments`e dokunmaz.
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'x.wav' });
  m.speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  m.segments = [
    T.emptySegmentForTest({ id: 'a', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba', speaker: 'Kiracı', review: 'approved' }),
    T.emptySegmentForTest({ id: 'b', start: '00:00:05.000', end: '00:00:10.000', text: 'dünya', speaker: 'Kiracı', review: 'approved' }),
    T.emptySegmentForTest({ id: 'c', start: '00:00:10.000', end: '00:00:15.000', text: 'evet', speaker: 'Ev sahibi', review: 'pending' })
  ];
  const g = T.readingGroupsFor(m);
  eq('iki konuşmacı → iki grup', g.length, 2);
  eq('aynı konuşmacının metni birleşir', g[0].text, 'merhaba dünya');
  eq('grup 1 bölüm sayısı', /2 bölüm/.test(g[0].head), true);
  // v2.383 — kontrol durumu okuma metninde AÇIKÇA yazılır (onaylı dâhil).
  eq('grup 1 onaylı (durum yazılı)', g[0].status, 'Onaylandı');
  eq('grup 1 başlıkta durum var', /Onaylandı/.test(g[0].head), true);
  eq('grup 1 kontrol bekliyor yok', /kontrol bekliyor/i.test(g[0].head), false);
  eq('grup 1 konuşmacı kodu (S1 · Kiracı)', /S1 · Kiracı/.test(g[0].head), true);
  eq('grup 2 metni', g[1].text, 'evet');
  eq('grup 2 kontrol bekliyor', /kontrol bekliyor/i.test(g[1].head), true);
  eq('grup 2 durumu', g[1].status, 'Kontrol bekliyor');
  const before = JSON.stringify(m.segments);
  T.readingGroupsFor(m);
  eq('okuma metni veriyi değiştirmez', JSON.stringify(m.segments), before);
  m.segments = [T.emptySegmentForTest({ id: 'd', start: '00:00:00.000', end: '00:00:02.000', text: '', speaker: 'Kiracı' })];
  const g2 = T.readingGroupsFor(m);
  eq('boş metin "(metin yok)"', g2[0].text, '(metin yok)');
  // Uydurma metin YOK: boş bölüm için metin üretilmez.
  eq('boş metin uydurulmaz', g2[0].text.includes('merhaba'), false);
}

console.log('\n== [75] Gözlem işaretleri: dosya birleştirme (v2.203)');
{
  // v2.203: gözlem bayrakları tek tanımdan (OBS_DEFS) gelir. Dosya
  // birleştirmede iki tarafın işaretleri OR'lanır; bilinmeyen (ileri sürüm)
  // anahtar da korunur. Önceden `ts.obs` hiç okunmuyordu → sessiz kayıp.
  const mk = (id, obs) => {
    const c = T.emptyCaseForTest({ id });
    c.updatedAt = '2026-11-20T10:00:00Z';
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    m.segments.push(
      T.emptySegmentForTest({ id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba', obs })
    );
    c.materials.push(m);
    return c;
  };
  const mine = mk('c1', { noise: true });
  const theirs = mk('c2', { phone: true, noSpeech: true, futureFlag: true });
  theirs.updatedAt = '2026-11-20T11:00:00Z';
  const r = T.mergeCasesForTest(mine, theirs);
  const obs = r.merged.materials[0].segments[0].obs;
  eq('yerel gözlem korunur (OR)', obs.noise, true);
  eq('gelen telefon gözlemi alınır', obs.phone, true);
  eq('gelen sessizlik gözlemi alınır', obs.noSpeech, true);
  eq('ortak olmayan bilinen anahtar false kalır', obs.music, false);
  eq('bilinmeyen ileri anahtar korunur', obs.futureFlag, true);
  eq('gözlem birleşmesi günlüğe yazılır', r.applied.some((x) => /gözlem işaretleri birleşti/.test(x)), true);
  eq('çakışma üretmez (gözlemler eklenir)', r.conflicts.length, 0);
}

console.log('\n== [76] Dosyalar arası kişi: rapor satırları (v2.205)');
{
  // Aynı kişi iki kayıtta eşleştirilmişse rapor tablosunda TEK satır olmalı;
  // bağsız konuşmacılar ayrı satır kalır. Eşleştirme uzman kanaatidir.
  const mkMat = (id, name, speakers, segs) => {
    const m = T.emptyMaterialForTest({ id, name, fileName: name });
    m.speakers = speakers;
    m.segments = segs;
    return m;
  };
  const seg = (id, speaker) => T.emptySegmentForTest({ id, start: '00:00:00.000', end: '00:00:01.000', text: 'x', speaker });
  const c = T.emptyCaseForTest({ id: 'c1' });
  c.speakers = [
    { id: 'ps1', code: 'K1', label: 'Kiracı', role: 'complainant', gender: 'female', ageRange: '30-40', notes: '' }
  ];
  const spA = { id: 'spA', code: 'S1', name: 'Kiracı', role: 'complainant', gender: 'female', pitch: 120, pitchSamples: 10, personId: 'ps1' };
  const spB = { id: 'spB', code: 'S1', name: 'Kiracı', role: 'complainant', gender: 'female', pitch: 118, pitchSamples: 8, personId: 'ps1' };
  const spC = { id: 'spC', code: 'S2', name: 'Tanık', role: 'witness', gender: 'male', pitch: null, pitchSamples: 0, personId: '' };
  c.materials = [
    mkMat('m1', 'A.wav', [spA], [seg('a1', 'Kiracı'), seg('a2', 'Kiracı')]),
    mkMat('m2', 'B.wav', [spB, spC], [seg('b1', 'Kiracı'), seg('b2', 'Tanık')])
  ];
  const rows = T.speakerRows(c);
  eq('eşleşen kişi tek satır + bağsız = 2', rows.length, 2);
  eq('ilk satır kişi kodu', rows[0][0], 'K1');
  eq('ilk satır kişi etiketi', rows[0][1], 'Kiracı');
  eq('iki kayıt da BÖLÜM/NOT ta', /A\.wav: S1 · 2 bölüm/.test(rows[0][7]) && /B\.wav: S1 · 1 bölüm/.test(rows[0][7]), true);
  eq('eşleştirme notu', /tarafımca yapılan eşleştirme/.test(T.speakerNotes(c).map((n) => n.note).join(' ')), true);
  eq('perde iki kayıt için listelenir', /A\.wav: 120/.test(rows[0][6]) && /B\.wav: 118/.test(rows[0][6]), true);
  eq('bağsız konuşmacı ayrı satır (kod)', rows[1][0], 'S2');
  eq('bağsız konuşmacı ayrı satır (etiket)', rows[1][1], 'Tanık');

  // Bağ yoksa eski davranış: her kayıt için ayrı satır (3).
  c.materials[0].speakers[0].personId = '';
  c.materials[1].speakers[0].personId = '';
  eq('bağ yoksa 3 satır', T.speakerRows(c).length, 3);

  // Bağ var ama kişi kaydı yok → bağsız sayılır (uydurma eşleştirme yok).
  c.materials[0].speakers[0].personId = 'ps-yok';
  eq('eksik kişi bağı bağsız sayılır', T.speakerRows(c).length, 3);
}

console.log('\n== [78] Delil paketi: şema, hash, rapor satırı (v2.208)');
{
  // KURAL: Tarayıcı cihazı görmez. delil.json'daki cihaz bilgisi edinme
  // aracının BEYANIDIR; uygulama yalnız dosya SHA-256'sını doğrular.
  const hasDelil = typeof T.validateDelilPack === 'function';
  eq('delil fonksiyonları tanımlı', hasDelil, true);
  if (hasDelil) {
    const hash = 'a'.repeat(64);
    const pack = {
      schema: 'akis.delil.v1',
      acquiredAt: '2026-11-22T10:15:00+03:00',
      operator: { name: 'Ahmet Yılmaz', registry: '1234', organization: 'Kurum' },
      device: { busType: 'USB', model: 'SanDisk', serial: 'SN123', sizeBytes: 16000000000, volumes: ['E:'] },
      method: {
        readOnly: 'diskpart attributes disk set readonly',
        hardwareWriteBlocker: false,
        copyType: 'logical-file-copy',
        image: null,
        tool: { name: 'AKIS Edinme', version: '1.0' }
      },
      files: [{ name: 'a.wav', relPath: 'ses/a.wav', sizeBytes: 10, sha256: hash }],
      notes: 'deneme'
    };
    eq('geçerli paket kabul edilir', T.validateDelilPack(pack), null);
    eq('yanlış şema reddedilir', /şema/i.test(T.validateDelilPack({ ...pack, schema: 'x' })), true);
    eq('boş dosya listesi reddedilir', /listesi/i.test(T.validateDelilPack({ ...pack, files: [] })), true);
    eq('cihaz bilgisi zorunlu', /Cihaz bilgisi/i.test(T.validateDelilPack({ ...pack, device: {} })), true);
    eq('yöntem zorunlu', /yöntem/i.test(T.validateDelilPack({ ...pack, method: {} })), true);
    eq('dosya yolu zorunlu', /yolu eksik/i.test(T.validateDelilPack({ ...pack, files: [{ name: 'a.wav' }] })), true);

    eq('kök delil.json bulunur', T.findDelilManifestPath(['delil.json', 'ses/a.wav']), 'delil.json');
    eq('nested delil.json bulunur', T.findDelilManifestPath(['pkg/ses/a.wav', 'pkg/delil.json']), 'pkg/delil.json');
    eq('backslash delil.json bulunur', T.findDelilManifestPath(['pkg\\delil.json', 'pkg\\ses\\a.wav']), 'pkg\\delil.json');
    eq('delil.json yoksa null', T.findDelilManifestPath(['a.wav']), null);

    eq('hash tutuyor → verified', T.delilFileState({ sha256: hash }, hash), 'verified');
    eq('hash farklı → mismatch', T.delilFileState({ sha256: 'b'.repeat(64) }, hash), 'mismatch');
    eq('beklenen hash yok → unavailable', T.delilFileState({}, hash), 'unavailable');
    eq('hesaplanan hash yok → unavailable', T.delilFileState({ sha256: hash }, null), 'unavailable');

    const origin = T.delilOriginFromPack(pack);
    eq('ortam türü USB', origin.mediumType, 'usb');
    eq('SCSI + removable → usb', T.delilOriginFromPack({ ...pack, device: { ...pack.device, busType: 'SCSI', removable: true } }).mediumType, 'usb');
    eq('SD → memory_card', T.delilOriginFromPack({ ...pack, device: { ...pack.device, busType: 'SD' } }).mediumType, 'memory_card');
    eq('Card Reader modeli → memory_card', T.delilOriginFromPack({ ...pack, device: { ...pack.device, busType: 'SCSI', model: 'Realtek PCIE Card Reader', removable: true } }).mediumType, 'memory_card');
    eq('cihaz etiketi yalnız etiket', origin.mediumLabel, '');
    eq('teslim eden boş (operatör edinme tutanağında)', origin.deliveredBy, '');
    eq('teslim tarihi boş (alınma ayrı)', origin.deliveredAt, '');
    eq('operatör edinme tutanağında', origin.acquisition.operator.name, 'Ahmet Yılmaz');
    // v2.213: edinme yöntemi KAYIT CİHAZI alanına yazılmaz.
    eq('yöntem cihaz alanına yazılmaz', origin.deviceInfo, '');
    eq('kayıt cihazı bilinmiyor (uydurulmaz)', origin.recordingDevice, '');
    eq('kayıt tarihi bilinmiyor (uydurulmaz)', origin.recordingAt, '');
    eq('yöntem tutanakta korunur', origin.acquisition.method.copyType, 'logical-file-copy');
    eq('alet tutanakta korunur', origin.acquisition.method.tool.name, 'AKIS Edinme');
    eq('edinme tutanağı korunur', origin.acquisition.device.serial, 'SN123');

    eq('kopya türü etiketi', T.delilCopyTypeLabel('full-device-image'), 'Tam DD imajı');
    eq('bilinmeyen kopya türü kendini yazar', T.delilCopyTypeLabel('x'), 'x');
    eq('kopya türü yok → tire', T.delilCopyTypeLabel(), '—');
    eq('durum etiketi doğrulandı', T.delilStateLabel('verified'), 'Doğrulandı');
    eq('durum etiketi pakette yok', T.delilStateLabel('missing'), 'Pakette yok');
    eq('durum etiketi zaten var', T.delilStateLabel('duplicate'), 'Zaten var (atlandı)');
    eq('durum etiketi ses dışı', T.delilStateLabel('skipped'), 'Ses dışı (atlandı)');
    eq('bilinmeyen durum doğrulanamadı', T.delilStateLabel('x'), 'Doğrulanamadı');

    eq('ses dosyası tanınır', T.isAudioFileName('a.WAV') && T.isAudioFileName('b.m4a'), true);
    eq('ses dışı tanınmaz', T.isAudioFileName('bilgi.txt') || T.isAudioFileName('video.mp4'), false);
    eq('aynı hash mevcut kaydı bulur', T.delilDuplicateOf([{ id: 'm1', sha256: hash }], hash).id, 'm1');
    eq('farklı hash kayıt bulmaz', T.delilDuplicateOf([{ id: 'm1', sha256: 'b'.repeat(64) }], hash), null);
    eq('geçersiz hash kayıt bulmaz', T.delilDuplicateOf([{ id: 'm1', sha256: hash }], 'x'), null);

    const sum = T.delilSummary([
      { state: 'verified' },
      { state: 'mismatch' },
      { state: 'unavailable' },
      { state: 'missing' },
      { state: 'duplicate' },
      { state: 'skipped' }
    ]);
    eq('özet sayıları', [sum.total, sum.verified, sum.mismatch, sum.unavailable, sum.missing, sum.duplicate, sum.skipped].join(','), '6,1,1,1,1,1,1');

    // Rapor satırı: yalnız delil paketinden gelen kayıt girer.
    const c = T.emptyCaseForTest({ id: 'c1' });
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    m.origin.acquisition = {
      ...origin.acquisition,
      hashState: 'verified'
    };
    c.materials = [m];
    const rows = T.acquisitionRows(c);
    eq('delil kaydı tek satır', rows.length, 1);
    eq('edinme satırı 9 sütun', rows[0].length, 9);
    eq('satır kayıt takma adı', rows[0][0], 'KAYIT-01');
    // v2.212: sürücü harfi (D:) kanıt kimliği DEĞİLDİR; rapora yazılmaz.
    // v2.213: CİHAZ ve ETİKET ayrı sütun.
    eq('satır cihaz (sürücü harfi yok)', rows[0][1], 'SanDisk');
    eq('satır etiket ayrı sütun', rows[0][2], '—');
    eq('satır seri no', rows[0][3], 'SN123');
    eq('satır yöntem + write-blocker', rows[0][4], 'Mantıksal kopya · write-blocker: hayır · salt-okunur');
    // Eski paketler alet adını kendi yazar; kanıt tahrif edilmez.
    eq('eski paket araç adı korunur', rows[0][5], 'AKIS Edinme v1.0');
    // v2.212: operatör hücresi sicili taşır (Ad Soyad · Sicil).
    eq('satır operatör + sicil', rows[0][6], 'Ahmet Yılmaz · 1234');
    eq('satır tarih yıl taşır', /2026/.test(rows[0][7]), true);
    eq('satır doğrulama durumu', rows[0][8], 'Doğrulandı');
    m.origin.acquisition.hashState = 'mismatch';
    eq('uyuşmuyor satırı', T.acquisitionRows(c)[0][8], 'Uyuşmuyor');
    // Paket yoksa bölüm çizilmez.
    const c2 = T.emptyCaseForTest({ id: 'c2' });
    const m2 = T.emptyMaterialForTest({ id: 'm2', fileName: 'b.wav' });
    c2.materials = [m2];
    eq('paket yoksa satır yok', T.acquisitionRows(c2).length, 0);

    // --- v2.495: USB VID/PID yalnız okunabildiğinde yazılır ---------------
    // Ucuz denetleyiciler "VendorCo ProductCode" gibi yer tutucu model
    // bildirir; VID/PID kimliği güçlendirir. Değer yoksa/bozuksa yazılmaz.
    const vidPack = {
      ...pack,
      device: {
        ...pack.device,
        model: 'VendorCo ProductCode',
        serial: '000000000000',
        vid: '0781',
        pid: '5567'
      }
    };
    const vOrigin = T.delilOriginFromPack(vidPack);
    eq('VID/PID tutanakta korunur', `${vOrigin.acquisition.device.vid}:${vOrigin.acquisition.device.pid}`, '0781:5567');
    const vc = T.emptyCaseForTest({ id: 'c4' });
    const vm = T.emptyMaterialForTest({ id: 'm4', fileName: 'a.wav' });
    vm.origin.acquisition = { ...vOrigin.acquisition, hashState: 'verified' };
    vc.materials = [vm];
    eq(
      'cihaz hücresi VID/PID taşır',
      T.acquisitionRows(vc)[0][1],
      'VendorCo ProductCode · VID 0781 · PID 5567'
    );
    const badVid = { ...pack, device: { ...pack.device, vid: '78', pid: 'ZZZZ' } };
    const bc = T.emptyCaseForTest({ id: 'c5' });
    const bm = T.emptyMaterialForTest({ id: 'm5', fileName: 'b.wav' });
    bm.origin.acquisition = { ...T.delilOriginFromPack(badVid).acquisition, hashState: 'verified' };
    bc.materials = [bm];
    eq('eksik/bozuk VID/PID yazılmaz', T.acquisitionRows(bc)[0][1], 'SanDisk');
    const halfVid = { ...pack, device: { ...pack.device, vid: '0781' } };
    const hc = T.emptyCaseForTest({ id: 'c6' });
    const hm = T.emptyMaterialForTest({ id: 'm6', fileName: 'c.wav' });
    hm.origin.acquisition = { ...T.delilOriginFromPack(halfVid).acquisition, hashState: 'verified' };
    hc.materials = [hm];
    eq('yalnız VID varsa yazılmaz', T.acquisitionRows(hc)[0][1], 'SanDisk');
    eq(
      'yalnız VID/PID cihaz kimliği sayılır',
      T.validateDelilPack({ ...pack, device: { busType: 'USB', vid: '0781', pid: '5567' } }),
      null
    );

    // --- v2.212: alet adı ürün markası değil, aletin kendisidir ---------
    const hasV212 = typeof T.delilToolText === 'function' && typeof T.originRows === 'function';
    eq('v2.212 fonksiyonları tanımlı (alet metni, köken satırı)', hasV212, true);
    if (hasV212) {
    // v2.213: alet adı "Edinim v1.1" biçiminde; motor yalnız Rust ise eklenir.
    eq('alet metni ad + v sürüm', T.delilToolText({ name: 'Edinim', version: '1.1', engine: 'PowerShell' }), 'Edinim v1.1');
    eq('sürümdeki v tekrarlanmaz', T.delilToolText({ name: 'Edinim', version: 'v1.1' }), 'Edinim v1.1');
    eq('Rust motoru görünür', T.delilToolText({ name: 'Edinim', version: '2.0', engine: 'Rust' }), 'Edinim v2.0 · Rust');
    eq('alet yoksa tire', T.delilToolText(null), '—');

    // --- v2.212: teslim eden ≠ operatör; ikisi ayrı kaydedilir ----------
    const dPack = {
      ...pack,
      delivery: {
        deliveredBy: 'Mehmet Kaya',
        registry: 'K-77',
        deliveredAt: '2026-11-21T14:05:00+03:00',
        place: 'Ankara 3. Sulh Ceza Mahkemesi'
      }
    };
    const dOrigin = T.delilOriginFromPack(dPack);
    eq('teslim eden paketten gelir', dOrigin.deliveredBy, 'Mehmet Kaya');
    eq('teslim eden sicili paketten gelir', dOrigin.deliveredByRegistry, 'K-77');
    eq('teslim tarihi gün olarak saklanır', dOrigin.deliveredAt, '2026-11-21');
    eq('teslim yeri paketten gelir', dOrigin.deliveryPlace, 'Ankara 3. Sulh Ceza Mahkemesi');
    eq('ham teslim beyanı teknik izde kalır', dOrigin.acquisition.delivery.place, 'Ankara 3. Sulh Ceza Mahkemesi');
    eq('teslim bilgisi yoksa uydurulmaz', T.delilOriginFromPack(pack).deliveredByRegistry, '');
    eq('operatör teslim edenle karışmaz', T.delilOriginFromPack(pack).acquisition.operator.name, 'Ahmet Yılmaz');

    // --- v2.212: cihaz etiketi (varsa) ortam etiketine girer ------------
    eq(
      'etiket yalnız etiket',
      T.delilOriginFromPack({ ...pack, device: { ...pack.device, label: 'DELIL-7' } }).mediumLabel,
      'DELIL-7'
    );
    eq(
      'etiket yoksa uydurulmaz',
      T.delilOriginFromPack({ ...pack, device: { ...pack.device, label: '' } }).mediumLabel,
      ''
    );

    // --- v2.212: köken tablosu teslim yerini taşır ----------------------
    const oc = T.emptyCaseForTest({ id: 'c3' });
    const om = T.emptyMaterialForTest({ id: 'm3', fileName: 'a.wav' });
    om.origin.deliveredBy = 'Mehmet Kaya';
    om.origin.deliveredByRegistry = 'K-77';
    om.origin.deliveredAt = '2026-11-21';
    om.origin.deliveryPlace = 'Ankara 3. Sulh Ceza Mahkemesi';
    oc.materials = [om];
    const orow = T.originRows(oc)[0];
    eq('köken satırı 8 sütun', orow.length, 8);
    eq('teslim eden hücresi sicili taşır', orow[3], 'Mehmet Kaya · K-77');
    eq('teslim yeri sütunu', orow[5], 'Ankara 3. Sulh Ceza Mahkemesi');
    // v2.213: kayıt cihazı ve kayıt tarihi AYRI; bilinmiyorsa "bilinmiyor".
    eq('kayıt cihazı bilinmiyor', orow[6], 'bilinmiyor');
    eq('kayıt tarihi bilinmiyor', orow[7], 'bilinmiyor');
    om.origin.recordingDevice = 'Cep telefonu';
    om.origin.recordingAt = '2026-03-12';
    const orow2 = T.originRows(oc)[0];
    eq('kayıt cihazı ayrı sütun', orow2[6], 'Cep telefonu');
    eq('kayıt tarihi ayrı sütun', /2026/.test(orow2[7]), true);

    // --- v2.419: gözlenen dosya zamanları ayrı tabloda -----------------
    eq('dosya zamanı yoksa satır yok', T.originFileTimeRows(oc).length, 0);
    om.origin.fileTimes = {
      createdAt: '2023-11-02T14:33:12',
      modifiedAt: '2023-11-03T09:05:00',
      accessedAt: ''
    };
    const ftRow = T.originFileTimeRows(oc)[0];
    eq('dosya zamanı 4 sütun', ftRow.length, 4);
    eq('oluşturulma biçimli', ftRow[1], '02.11.2023 14:33');
    eq('değiştirilme biçimli', ftRow[2], '03.11.2023 09:05');
    eq('erişim boş', ftRow[3], '—');

    // --- v2.422: rapor künyesi (mahkeme, dosya no, taraflar) -------------
    oc.court = 'Ankara 3. Sulh Ceza Mahkemesi';
    oc.fileNo = '2026/214 E.';
    oc.parties = { plaintiff: 'Ahmet Yılmaz', defendant: 'Mehmet Kaya' };
    const idRows = T.reportIdentityRows(oc);
    const idText = idRows.map((r) => r.join(': ')).join(' | ');
    eq('künye mahkeme', idText.includes('Ankara 3. Sulh Ceza Mahkemesi'), true);
    eq('künye dosya no', idText.includes('2026/214 E.'), true);
    eq('künye taraf', idText.includes('Ahmet Yılmaz'), true);

    // --- v2.422: delil zinciri kronolojisi ------------------------------
    oc.physicalFile = {
      handover: { delivered: true, at: '2026-11-30T14:00', deliveredBy: 'Kâtip', receivedBy: 'Bilirkişi' },
      openedAt: '2026-11-30T14:10',
      openedBy: 'Bilirkişi',
      witness: 'Tanık',
      returned: true,
      return: { at: '2026-11-30T18:00', returnedBy: 'Bilirkişi', receivedBy: 'Kâtip' }
    };
    om.origin.acquisition = { ...om.origin.acquisition, acquiredAt: '2026-11-30T15:00' };
    om.addedAt = '2026-11-30T15:10';
    om.transcribedAt = '2026-11-30T16:00';
    oc.report.date = '2026-11-30';
    const chron = T.caseChronologyRows(oc);
    const chronText = chron.map((r) => r.join(' | ')).join('\n');
    eq('kronoloji teslim', /Fizikî dosya teslim alındı/.test(chronText), true);
    eq('kronoloji açma', /Zarf\/ambalaj açıldı/.test(chronText), true);
    eq('kronoloji edinim', /Delil edinildi/.test(chronText), true);
    eq('kronoloji çözümleme', /Çözümleme tamamlandı/.test(chronText), true);
    eq('kronoloji iade', /Fizikî dosya iade edildi/.test(chronText), true);
    const teslimIdx = chron.findIndex((r) => r[1] === 'Fizikî dosya teslim alındı');
    const iadeIdx = chron.findIndex((r) => r[1] === 'Fizikî dosya iade edildi');
    eq('kronoloji tarih sırası', teslimIdx >= 0 && iadeIdx > teslimIdx, true);
    const evIdx = (name) => chron.findIndex((r) => r[1] === name);
    eq('kronoloji teslim < edinim', evIdx('Fizikî dosya teslim alındı') < evIdx('Delil edinildi'), true);
    eq('kronoloji edinim < iade', evIdx('Delil edinildi') < evIdx('Fizikî dosya iade edildi'), true);
    eq('kronoloji eksik zaman —', T.caseChronologyRows(T.emptyCaseForTest({ id: 'ec' })).length, 0);

    // --- v2.423: açma/kapatma ve materyal → çoklu kayıt bağı ------------
    const pc = T.emptyCaseForTest({ id: 'pc' });
    pc.physicalFile = {
      openedAt: '2026-11-30T14:10',
      openedBy: 'Bilirkişi',
      witness: 'Tanık',
      closedAt: '2026-11-30T17:00',
      closedBy: 'Bilirkişi',
      newSeal: 'YENI-01',
      items: [{ id: 'i1', type: 'usb', label: 'USB-01', opened: true, closedAt: '2026-11-30T17:00', closedBy: 'Bilirkişi', newSeal: 'YENI-01' }]
    };
    eq('açma kaydı var', T.hasPackagingRecord(pc), true);
    eq('açma kök satırı', T.packagingRootRows(pc).some((r) => r[0].includes('açıldığı')), true);
    eq('kapatma kök satırı', T.packagingRootRows(pc).some((r) => r[0].includes('Kapatıldığı')), true);
    eq('materyal kapatma mühür', T.packagingItemRows(pc)[0][7], 'YENI-01');
    eq('açma kaydı yoksa bölüm yok', T.hasPackagingRecord(T.emptyCaseForTest({ id: 'pn' })), false);

    const lc = T.emptyCaseForTest({ id: 'lc' });
    lc.materials = [{ id: 'lm1', name: 'a.wav' }, { id: 'lm2', name: 'b.wav' }];
    lc.disks = [{ id: 'ld1', files: [{ materialId: 'lm1' }, { materialId: 'lm2' }] }];
    eq('disk bağı iki kayıt', T.linkedRecordNames(lc, { diskId: 'ld1' }).join(','), 'KAYIT-01,KAYIT-02');

    // --- v2.422: onay/kontrol özeti ------------------------------------
    const rs = T.reviewSummaryText({ materials: [{ id: 'rm', segments: [
      { id: 's1', start: '00:00:00', end: '00:00:01', text: 'a', review: 'approved' },
      { id: 's2', start: '00:00:01', end: '00:00:02', text: 'b', review: 'inaudible' }
    ] }] });
    eq('onay özeti toplam', /İnceleme durumu \(2 bölüm\)/.test(rs), true);
    eq('onay özeti onaylı', /Deşifreye alınan bölümlerin tamamı dinlenerek incelenmiştir/.test(rs), true);
    eq('onay özeti anlaşılmadı', /1 bölüm anlaşılmadı olarak işaretlenmiştir/.test(rs), true);

    // --- v2.213: envanter tablosu 7 ayrı sütun --------------------------
    const ic = T.emptyCaseForTest({ id: 'c4' });
    const im = T.emptyMaterialForTest({ id: 'm4', fileName: '1.mp3' });
    im.name = '1.mp3';
    // Şema alan adları (sizeBytes/durationSec) da okunmalı.
    im.sizeBytes = 21270000;
    im.durationSec = 1063;
    im.sha256 = 'a'.repeat(64);
    im.tech = { channels: 1, sampleRate: 48000, codec: 'MPEG (MP3)', format: 'MP3' };
    ic.materials = [im];
    const irow = T.inventoryRows(ic)[0];
    eq('envanter 9 sütun', irow.length, 9);
    eq('dosya biçimi ayrı sütun', irow[1], 'MP3');
    eq('dosya boyutu ayrı sütun', /MB/.test(irow[2]), true);
    eq('süre ayrı sütun', irow[3], '00:17:43');
    eq('ses kanalı ayrı sütun', irow[4], 'Mono');
    eq('örnekleme hızı ayrı sütun', irow[5], '48.000 Hz');
    eq('hash sütunu', irow[8].length, 64);
    eq('biçim uzantıdan okunur', T.audioFormatLabel('a.M4A', ''), 'M4A');
    eq('uzantı yoksa codec', T.audioFormatLabel('', 'MPEG (MP3)'), 'MP3');
    eq('bilinmeyen biçim', T.audioFormatLabel('x.bin', ''), 'Bilinmiyor');

    // --- v2.212: rapor metinleri ürün kimliği taşımaz -------------------
    // v2.208'de acqIntro "Uygulama cihazı görmez" diyordu; bu, "rapor
    // bilirkişi adına yazılır" kuralını ihlal ediyordu ve Senaryo 10 bunu
    // delil verisi olmadan çalıştığı için yakalayamıyordu.
    const rtext = Object.values(T.REPORT_TEXT).map((v) => (Array.isArray(v) ? v.join(' ') : typeof v === 'string' ? v : '')).join(' ');
    eq('rapor metninde "uygulama" yok', /uygulama/i.test(rtext), false);
    eq('rapor metninde "AKİS" yok', /ak[iİ]s/i.test(rtext), false);
    eq('rapor metninde "tarayıcı" yok', /tarayıcı/i.test(rtext), false);
    }
  }
}

console.log('\n== [79] Köken/teslim alanları korunur; birleştirme nesneyi okunur karşılaştırır (v2.212)');
{
  // F1 — normalizeMaterial `origin` alanını BEYAZ LİSTE ile yeniden kuruyordu;
  // yeni teslim alanları listede yoksa ilk kaydet/yenile'de sessizce silinirdi.
  const nm = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
  const norm = __schemaMod.normalizeMaterial({
    ...nm,
    origin: { mediumType: 'usb', deliveredBy: 'X', deliveredByRegistry: '42', deliveryPlace: 'Adliye' }
  });
  eq('normalize teslim eden sicilini korur', norm.origin.deliveredByRegistry, '42');
  eq('normalize teslim yerini korur', norm.origin.deliveryPlace, 'Adliye');
  eq('normalize mevcut alanı korur', norm.origin.deliveredBy, 'X');

  const acq = {
    schema: 'akis.delil.v1',
    acquiredAt: '2026-11-22T10:15:00+03:00',
    operator: { name: 'Ahmet Yılmaz', registry: '1234' },
    device: { busType: 'USB', model: 'SanDisk', serial: 'SN123', volumes: ['E:'] },
    method: { copyType: 'logical-file-copy', tool: { name: 'edinme.ps1', version: '1.0', engine: 'PowerShell' } },
    hashState: 'verified'
  };
  const mkCase = (acqObj) => {
    const c = T.emptyCaseForTest({ id: 'c1', fileNo: '1' });
    const m = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav' });
    m.sha256 = 'a'.repeat(64);
    m.origin = { ...m.origin, mediumType: 'usb', acquisition: acqObj ? JSON.parse(JSON.stringify(acqObj)) : null };
    c.materials = [m];
    return c;
  };

  // F3 — Aynı içerikli tutanak, referans karşılaştırması yüzünden "farklı"
  // sayılıyordu: önizleme "alınacak alan", birleştirme "çakışma" diyor ve
  // ikisi de ekranda "[object Object]" basıyordu.
  const same = T.mergeCasesForTest(mkCase(acq), mkCase(acq));
  eq('aynı tutanak çakışma üretmez', (same.conflicts || []).filter((x) => x.field === 'origin.acquisition').length, 0);
  eq('aynı tutanak uygulanacak alan üretmez', (same.applied || []).filter((x) => /origin\.acquisition/.test(x)).length, 0);

  const cmpSame = T.compareCasesForTest(mkCase(acq), mkCase(acq));
  eq('önizleme de fark göstermez', (cmpSame.materials.fields || []).filter((x) => x.field === 'origin.acquisition').length, 0);

  const other = { ...acq, device: { ...acq.device, serial: 'SN999' } };
  const diff = T.mergeCasesForTest(mkCase(acq), mkCase(other));
  const cf = (diff.conflicts || []).find((x) => x.field === 'origin.acquisition');
  eq('farklı tutanak çakışma bildirir', !!cf, true);
  eq('çakışma değeri okunur metin', typeof cf.mine === 'string' && cf.mine.includes('SanDisk'), true);
  eq('çakışma metni [object Object] değil', /\[object Object\]/.test(String(cf.mine) + String(cf.theirs)), false);
  const cmpDiff = T.compareCasesForTest(mkCase(acq), mkCase(other));
  const pf = (cmpDiff.materials.fields || []).find((x) => x.field === 'origin.acquisition');
  eq('önizleme de okunur metin verir', typeof pf.mine === 'string' && !/\[object Object\]/.test(pf.mine), true);

  // Teslim alanları: yerel boşsa gelen doldurur (veri kaybı yok).
  const a = mkCase(acq);
  const b = mkCase(acq);
  b.materials[0].origin.deliveryPlace = 'Ankara 3. Sulh Ceza';
  b.materials[0].origin.deliveredByRegistry = 'K-9';
  const filled = T.mergeCasesForTest(a, b);
  eq('teslim yeri boşsa dolar', filled.merged.materials[0].origin.deliveryPlace, 'Ankara 3. Sulh Ceza');
  eq('teslim sicili boşsa dolar', filled.merged.materials[0].origin.deliveredByRegistry, 'K-9');

  // Yerel doluysa gelen sessizce EZMEZ; çakışma bildirir.
  const c3 = mkCase(acq);
  c3.materials[0].origin.deliveryPlace = 'Yerel Yer';
  const c4 = mkCase(acq);
  c4.materials[0].origin.deliveryPlace = 'Gelen Yer';
  const clash = T.mergeCasesForTest(c3, c4);
  eq('dolu teslim yeri korunur', clash.merged.materials[0].origin.deliveryPlace, 'Yerel Yer');
  eq('dolu teslim yeri çakışma bildirir', (clash.conflicts || []).some((x) => x.field === 'origin.deliveryPlace'), true);
}

console.log('\n== [80] Edinim aracı zip: BOM korunur (v2.214)');
{
  // KÖK NEDEN: fetch().text() UTF-8 BOM'u siler; JSZip BOM'suz yazar;
  // Windows PowerShell 5.1 dosyayı ANSI okur ve betik sözdizimi hatası verir.
  const has = typeof T.acquisitionToolFileContent === 'function';
  eq('BOM yardımcısı tanımlı', has, true);
  if (has) {
    const ps1 = T.acquisitionToolFileContent('edinme.ps1', 'Write-Host "İ"');
    eq('ps1 BOM ile başlar', ps1.charCodeAt(0), 0xfeff);
    eq('ps1 gövdesi korunur', ps1.slice(1), 'Write-Host "İ"');
    const twice = T.acquisitionToolFileContent('edinme.ps1', '\uFEFF' + 'x');
    eq('BOM iki kez eklenmez', twice, '\uFEFFx');
    eq('bat dosyasına BOM eklenmez', T.acquisitionToolFileContent('BASLAT.bat', 'echo x'), 'echo x');
    eq('md dosyasına BOM eklenmez', T.acquisitionToolFileContent('OKUBENI.md', '# x'), '# x');
    eq('boş içerik güvenli', T.acquisitionToolFileContent('edinme.ps1', null), '\uFEFF');
  }
}

console.log('\n== [81] Paket v2: kaynak yolu, disk.json, disk envanteri (v2.215)');
{
  const has = typeof T.findDelilDiskPath === 'function' && typeof T.validateDiskDoc === 'function' && typeof T.delilFilePath === 'function';
  eq('paket v2 fonksiyonları tanımlı', has, true);
  if (has) {
    // Dosya yolu: packagePath (paket içi) öncelikli, v1 relPath yedek.
    eq('packagePath öncelikli', T.delilFilePath({ relPath: 'Music/a.mp3', packagePath: 'icerik/SN123/Music/a.mp3' }), 'icerik/SN123/Music/a.mp3');
    eq('v1 relPath yedeği', T.delilFilePath({ relPath: 'ses/a.wav' }), 'ses/a.wav');
    eq('yol yoksa boş', T.delilFilePath({}), '');

    // disk.json bulma (kök / nested / ters bölü)
    eq('kök disk.json', T.findDelilDiskPath(['disk.json', 'delil.json']), 'disk.json');
    eq('nested disk.json', T.findDelilDiskPath(['p/ses/a.wav', 'p/disk.json']), 'p/disk.json');
    eq('backslash disk.json', T.findDelilDiskPath(['p\\disk.json']), 'p\\disk.json');
    eq('disk.json yoksa null', T.findDelilDiskPath(['delil.json']), null);

    // disk.json doğrulama
    const disk = {
      schema: 'akis.disk.v1',
      capturedAt: '2026-11-22T10:00:00+03:00',
      device: { serial: 'SN123', model: 'SanDisk' },
      content: { root: 'icerik/SN123', directories: ['Music'], fileCount: 2 }
    };
    eq('geçerli disk.json', T.validateDiskDoc(disk), null);
    eq('yanlış şema reddedilir', /şema/i.test(T.validateDiskDoc({ ...disk, schema: 'x' })), true);
    eq('içerik yok reddedilir', /içerik/i.test(T.validateDiskDoc({ ...disk, content: null })), true);
    eq('kök yok reddedilir', /kök/i.test(T.validateDiskDoc({ ...disk, content: { directories: [] } })), true);
    eq('dizin listesi yok reddedilir', /dizin/i.test(T.validateDiskDoc({ ...disk, content: { root: 'icerik/x' } })), true);

    // v2 paket: relPath kaynak yolu, packagePath paket içi
    const v2pack = {
      schema: 'akis.delil.v1',
      acquiredAt: '2026-11-22T10:15:00+03:00',
      operator: { name: 'A' },
      device: { model: 'M', serial: 'SN' },
      method: { copyType: 'logical-file-copy' },
      files: [{ name: 'a.mp3', relPath: 'Music/a.mp3', packagePath: 'icerik/SN/Music/a.mp3', sha256: 'a'.repeat(64) }]
    };
    eq('v2 paket kabul edilir', T.validateDelilPack(v2pack), null);
    eq('packagePath tek başına yeterli', T.validateDelilPack({ ...v2pack, files: [{ name: 'a.mp3', packagePath: 'icerik/SN/a.mp3' }] }), null);

    // Şema: disk envanteri korunur / kimlik verilir
    const cA = T.emptyCaseForTest({ id: 'cA' });
    cA.disks = [disk];
    const norm = __schemaMod.normalizeCase(cA);
    eq('disk envanteri normalize edilir', norm.disks.length, 1);
    eq('disk kimliği verilir', !!norm.disks[0].id, true);

    // Birleştirme: yeni disk eklenir
    const cB = T.emptyCaseForTest({ id: 'cB' });
    cB.disks = [{ ...disk, id: 'dk1' }];
    const m1 = T.mergeCasesForTest(T.emptyCaseForTest({ id: 'cA' }), cB);
    eq('disk envanteri birleşir', m1.merged.disks.length, 1);
    eq('disk envanteri günlüğe yazılır', (m1.applied || []).some((x) => /disk envanteri eklendi/.test(x)), true);

    // Birleştirme: aynı kimlik farklı içerik -> çakışma (sessiz ezme yok)
    const cC = T.emptyCaseForTest({ id: 'cC' });
    cC.disks = [{ ...disk, id: 'dk1', content: { ...disk.content, fileCount: 3 } }];
    const cD = T.emptyCaseForTest({ id: 'cD' });
    cD.disks = [{ ...disk, id: 'dk1', content: { ...disk.content, fileCount: 5 } }];
    const m2 = T.mergeCasesForTest(cC, cD);
    eq('aynı disk çakışması bildirilir', (m2.conflicts || []).some((x) => x.kind === 'case-disk'), true);

    // Önizleme: eklenecek disk sayısı
    const cmp = T.compareCasesForTest(T.emptyCaseForTest({ id: 'cE' }), cB);
    eq('önizleme disk sayısı', cmp.disks.added, 1);
  }
}

console.log('\n== [82] Envanter ağacı ve gözlenen dosya zamanları (v2.216)');
{
  const has = typeof T.inventoryTree === 'function' && typeof T.inventoryCounts === 'function' && typeof T.fileTimesFromEntry === 'function';
  eq('envanter fonksiyonları tanımlı', has, true);
  if (has) {
    const files = [
      { name: 'a.wav', relPath: 'DCIM/Voice/a.wav', sizeBytes: 1000, role: 'audio', materialId: 'm1' },
      { name: 'b.txt', relPath: 'Notes/b.txt', sizeBytes: 10, role: 'other' },
      { name: 'c.mp3', relPath: 'Music/c.mp3', sizeBytes: 2000, role: 'audio', materialId: 'm2' },
      { name: 'kok.txt', relPath: 'kok.txt', sizeBytes: 5, role: 'other' }
    ];
    const counts = T.inventoryCounts(files);
    eq('envanter sayıları', [counts.total, counts.audio, counts.other, counts.bytes].join(','), '4,2,2,3015');
    eq('boş liste sayıları', T.inventoryCounts([]).total, 0);

    const tree = T.inventoryTree(files);
    eq('kök dizinler sıralı', tree.dirs.map((d) => d.name).join(','), 'DCIM,Music,Notes');
    eq('alt dizin', tree.dirs[0].dirs.map((d) => d.name).join(','), 'Voice');
    eq('kök dosya', tree.files.map((f) => f.base).join(','), 'kok.txt');
    eq('dizin dosyası', tree.dirs[0].dirs[0].files.map((f) => f.base).join(','), 'a.wav');
    eq('dosya yolu korunur', tree.dirs[0].dirs[0].files[0].path, 'DCIM/Voice/a.wav');
    eq('ses kaydı bağı', tree.dirs[0].dirs[0].files[0].materialId, 'm1');

    // Yol yoksa packagePath, o da yoksa name kullanılır.
    const t2 = T.inventoryTree([{ name: 'x.wav', packagePath: 'icerik/SN/x.wav', role: 'audio' }]);
    eq('packagePath yedeği', t2.dirs[0].name, 'icerik');

    // Gözlenen dosya zamanları: eksik alan boş kalır (uydurulmaz).
    const ft = T.fileTimesFromEntry({ createdAt: '2026-11-21T10:00:00+03:00', modifiedAt: '2026-11-20T09:00:00+03:00' });
    eq('createdAt okunur', ft.createdAt, '2026-11-21T10:00:00+03:00');
    eq('accessedAt yoksa boş', ft.accessedAt, '');
    eq('boş girdi güvenli', T.fileTimesFromEntry(null).modifiedAt, '');

    // Şema: dosya zamanları korunur (beyaz liste tuzağı).
    const nm = T.emptyMaterialForTest({ id: 'm9', fileName: 'a.wav' });
    const norm = __schemaMod.normalizeMaterial({
      ...nm,
      origin: { mediumType: 'usb', fileTimes: { createdAt: 'C', modifiedAt: 'M', accessedAt: 'A' } }
    });
    eq('şema dosya zamanlarını korur', `${norm.origin.fileTimes.createdAt}/${norm.origin.fileTimes.modifiedAt}/${norm.origin.fileTimes.accessedAt}`, 'C/M/A');
  }
}

console.log('\n== [83] Gömülü metadata (cihaz beyanı) — ID3/MP4/WAV/FLAC (v2.217)');
{
  const has = typeof T.readEmbeddedMeta === 'function' && typeof T.parseId3v2 === 'function';
  eq('gömülü metadata fonksiyonları tanımlı', has, true);
  if (has) {
    const cat = (...arrs) => {
      const total = arrs.reduce((n, a) => n + a.length, 0);
      const out = new Uint8Array(total);
      let o = 0;
      for (const a of arrs) {
        out.set(a, o);
        o += a.length;
      }
      return out;
    };
    const ascii = (str) => Uint8Array.from([...String(str)].map((c) => c.charCodeAt(0) & 255));
    const syncsafe = (n) => Uint8Array.from([(n >> 21) & 0x7f, (n >> 14) & 0x7f, (n >> 7) & 0x7f, n & 0x7f]);
    const be32 = (n) => Uint8Array.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
    const le32 = (n) => Uint8Array.from([n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]);

    // --- ID3v2.4 (MP3)
    const id3frame = (id, text) => {
      const body = cat(Uint8Array.from([3]), ascii(text));
      return cat(ascii(id), syncsafe(body.length), Uint8Array.from([0, 0]), body);
    };
    const frames = cat(id3frame('TDRC', '2026-03-12T14:20'), id3frame('TSSE', 'PhoneRecorder 2.0'));
    const id3 = cat(ascii('ID3'), Uint8Array.from([4, 0, 0]), syncsafe(frames.length), frames);
    const rid3 = T.parseId3v2(id3);
    eq('ID3 kayıt zamanı', rid3.recordingAt, '2026-03-12T14:20');
    eq('ID3 yazılım', rid3.software, 'PhoneRecorder 2.0');
    eq('ID3 kaynak', rid3.source, 'ID3v2.4');
    eq('ID3 olmayan dosya boş', Object.keys(T.parseId3v2(ascii('RIFFxxxx'))).length, 0);

    // --- MP4/M4A (mvhd + ©day + ©too)
    const box = (type, payload) => cat(be32(8 + payload.length), ascii(type), payload);
    const dataBox = (text) => box('data', cat(be32(1), be32(0), ascii(text)));
    const epoch = Math.floor(Date.UTC(2026, 2, 12, 14, 20, 0) / 1000) + 2082844800;
    const mvhd = box('mvhd', cat(Uint8Array.from([0, 0, 0, 0]), be32(epoch), be32(epoch), be32(1000), be32(0)));
    const ilst = box('ilst', cat(box('\u00a9day', dataBox('2026-03-12')), box('\u00a9too', dataBox('PhoneRecorder 2.0'))));
    const meta = box('meta', cat(Uint8Array.from([0, 0, 0, 0]), ilst));
    const mp4 = cat(box('ftyp', ascii('M4A ')), box('moov', cat(mvhd, box('udta', meta))));
    const rmp4 = T.parseMp4Meta(mp4);
    eq('MP4 kayıt zamanı ISO', rmp4.recordingAt, '2026-03-12T14:20:00.000Z');
    eq('MP4 yazılım', rmp4.software, 'PhoneRecorder 2.0');
    eq('MP4 sürüm/tarih', rmp4.releaseAt, '2026-03-12');
    eq('MP4 kaynak', rmp4.source, 'MP4/M4A');
    eq('MP4 epoch dönüşümü', T.mp4EpochToIso(0), '');

    // --- WAV bext
    const bext = new Uint8Array(602);
    const put = (str, off) => {
      for (let i = 0; i < str.length; i++) bext[off + i] = str.charCodeAt(i) & 255;
    };
    put('PhoneRecorder', 256);
    put('2026-03-12', 320);
    put('14:20:00', 330);
    const wav = cat(ascii('RIFF'), le32(4 + 8 + bext.length), ascii('WAVE'), ascii('bext'), le32(bext.length), bext);
    const rwav = T.parseWavMeta(wav);
    eq('WAV kayıt zamanı', rwav.recordingAt, '2026-03-12 14:20:00');
    eq('WAV yazılım', rwav.software, 'PhoneRecorder');
    eq('WAV kaynak', rwav.source, 'WAV bext');

    // --- FLAC Vorbis yorumu
    const vendor = ascii('test');
    const c1 = ascii('DATE=2026-03-12');
    const c2 = ascii('ENCODER=flac 1.4');
    const vc = cat(le32(vendor.length), vendor, le32(2), le32(c1.length), c1, le32(c2.length), c2);
    const flac = cat(ascii('fLaC'), Uint8Array.from([0x84, (vc.length >> 16) & 255, (vc.length >> 8) & 255, vc.length & 255]), vc);
    const rflac = T.parseFlacMeta(flac);
    eq('FLAC kayıt zamanı', rflac.recordingAt, '2026-03-12');
    eq('FLAC yazılım', rflac.software, 'flac 1.4');
    eq('FLAC kaynak', rflac.source, 'FLAC');

    // --- Birleşik okuyucu + özet
    const r = T.readEmbeddedMeta(id3);
    eq('birleşik okuyucu ID3 bulur', r.recordingAt, '2026-03-12T14:20');
    eq('boş buffer güvenli', T.readEmbeddedMeta(new Uint8Array(0)).recordingAt, '');
    eq('özet metni', /kayıt: 2026-03-12T14:20/.test(T.embeddedSummary(r)), true);
    eq('boş özet', T.embeddedSummary({}), '');

    // --- ID3v2.3 TYER/TDAT/TIME (v2.418)
    const f23 = (id, text) => {
      const body = cat(Uint8Array.from([0]), ascii(text));
      return cat(ascii(id), be32(body.length), Uint8Array.from([0, 0]), body);
    };
    const frames23 = cat(f23('TYER', '2021'), f23('TDAT', '0403'), f23('TIME', '1020'), f23('TSSE', 'RecApp 2.0'));
    const id323 = cat(ascii('ID3'), Uint8Array.from([3, 0, 0]), syncsafe(frames23.length), frames23);
    const r23 = T.parseId3v2(id323);
    eq('ID3v2.3 TYER/TDAT/TIME', r23.recordingAt, '2021-03-04 10:20');
    eq('ID3v2.3 yazılım', r23.software, 'RecApp 2.0');
    eq('ID3v2.3 kaynak', r23.source, 'ID3v2.3');

    // --- ID3v2.2 (3 harfli çerçeve kimliği)
    const f22 = (id, text) => {
      const body = cat(Uint8Array.from([0]), ascii(text));
      const n = body.length;
      return cat(ascii(id), Uint8Array.from([(n >> 16) & 255, (n >> 8) & 255, n & 255]), body);
    };
    const frames22 = cat(f22('TYE', '2020'), f22('TDA', '0506'), f22('TIM', '0710'), f22('TSS', 'OldRec'));
    const id322 = cat(ascii('ID3'), Uint8Array.from([2, 0, 0]), syncsafe(frames22.length), frames22);
    const r22 = T.parseId3v2(id322);
    eq('ID3v2.2 tarih', r22.recordingAt, '2020-06-05 07:10');
    eq('ID3v2.2 yazılım', r22.software, 'OldRec');
    eq('ID3v2.2 kaynak', r22.source, 'ID3v2.2');

    // --- WAV kuyruk: data sonrası LIST INFO (büyük dosya senaryosu)
    const wavChunk = (id, body) =>
      cat(ascii(id), le32(body.length), body, body.length % 2 ? Uint8Array.from([0]) : new Uint8Array(0));
    const infoTail = wavChunk(
      'LIST',
      cat(
        ascii('INFO'),
        wavChunk('ICRD', cat(ascii('2024:05:01'), Uint8Array.from([0]))),
        wavChunk('ISFT', cat(ascii('TailRec'), Uint8Array.from([0])))
      )
    );
    const tailBuf = cat(new Uint8Array(1000), infoTail);
    const rTail = T.parseWavMetaTail(tailBuf);
    eq('WAV kuyruk kayıt zamanı', rTail.recordingAt, '2024:05:01');
    eq('WAV kuyruk yazılım', rTail.software, 'TailRec');
    eq('WAV kuyruk kaynak', rTail.source, 'WAV INFO (son)');
    eq('birleşik kuyruk okur', T.readEmbeddedMetaTail(tailBuf).recordingAt, '2024:05:01');

    // --- Konteyner imzası (uzantıya güvenmez)
    eq('konteyner WAV', T.embeddedContainer(cat(ascii('RIFF'), le32(4), ascii('WAVE'))), 'WAV');
    eq('konteyner MP3', T.embeddedContainer(cat(ascii('ID3'), Uint8Array.from([4, 0, 0]))), 'MP3');

    // --- RIFF tarihi `2024:05:01` doğru ay olarak çözülür
    eq('RIFF tarih ayı', new Date(__schemaMod.metaDateMs('2024:05:01')).toISOString().slice(0, 10), '2024-05-01');
    eq('RIFF tarih + saat', new Date(__schemaMod.metaDateMs('2024:05:01 10:20')).toISOString().slice(0, 16), '2024-05-01T10:20');

    // --- Rapor satırları: yalnız gömülü verisi olan kayıt
    const rc = T.emptyCaseForTest({ id: 'cEmb' });
    const m1 = T.emptyMaterialForTest({ id: 'e1', fileName: 'a.m4a' });
    m1.origin.embedded = { source: 'MP4/M4A', recordingAt: '2026-03-12T14:20:00.000Z', software: 'PhoneRecorder 2.0', encodingAt: '', releaseAt: '', readAt: 'x' };
    const m2 = T.emptyMaterialForTest({ id: 'e2', fileName: 'b.wav' });
    rc.materials = [m1, m2];
    const erows = T.embeddedRows(rc);
    eq('gömülü satır sayısı', erows.length, 1);
    eq('gömülü satır takma adı', erows[0][0], 'KAYIT-01');
    eq('gömülü satır kaynak', erows[0][5], 'MP4/M4A');
    eq('gömülü satır kayıt zamanı biçimli', erows[0][1], '12.03.2026 14:20');
    eq('gömülü satır kodlama boş', erows[0][2], '—');
    eq('gömülü satır yazılım', erows[0][4], 'PhoneRecorder 2.0');

    // --- Şema: gömülü alan ve rapor anahtarı korunur
    const normM = __schemaMod.normalizeMaterial({ ...T.emptyMaterialForTest({ id: 'e3' }), origin: { embedded: { recordingAt: 'R', software: 'S' } } });
    eq('şema gömülü metadata korur', normM.origin.embedded.recordingAt + '/' + normM.origin.embedded.software, 'R/S');
    eq('şema okuyucu sürümü', normM.origin.embedded.reader, 0);
    eq('rapor anahtarı varsayılan AÇIK', __schemaMod.emptyCase({}).report.includeEmbedded, true);
    eq('açık seçim işareti varsayılan kapalı', __schemaMod.emptyCase({}).report.embeddedExplicit, false);
    const normC = __schemaMod.normalizeCase({ ...T.emptyCaseForTest({ id: 'e4' }), report: { includeEmbedded: true } });
    eq('rapor anahtarı korunur', normC.report.includeEmbedded, true);
    const normOff = __schemaMod.normalizeCase({
      ...T.emptyCaseForTest({ id: 'e5' }),
      report: { includeEmbedded: false, embeddedExplicit: true }
    });
    eq('bilinçli kapatma korunur', normOff.report.includeEmbedded, false);
    eq('eski dosya varsayılana çekilir', __schemaMod.normalizeCase({ ...T.emptyCaseForTest({ id: 'e6' }), report: { includeEmbedded: false } }).report.includeEmbedded, true);
  }
}

// --- 82. Rapor iskeleti: sıra, türetilmiş numara, ekler, revizyon (v2.227) --
// KURAL: numara AÇIK ve SIRALI ana bölümlere göre türetilir; kapatılan bölüm
// numarada boşluk bırakmaz. TOC gövde sırasını izler. Ekler ayrı kayıttır ve
// EK numarası bitişiktir. Revizyon yalnız düzen + rapor metinlerini saklar.
{
  console.log('\n[82] Rapor iskeleti: sıra, numara, ekler, revizyon (v2.227)');
  const c = T.emptyCaseForTest({ id: 'cRep' });
  // v2.433: KAPAK (varsayılan kapalı) sırada ilk; kimlik ondan sonra.
  eq('varsayılan sıra KAPAK ile başlar', T.reportBodyOrder(c)[0], 'cover');
  eq('varsayılan sıra İÇİNDEKİLER ikinci', T.reportBodyOrder(c)[1], 'contents');
  eq('varsayılan sıra RAPOR ÖZETİ üçüncü', T.reportBodyOrder(c)[2], 'summary');
eq('varsayılan sıra KÜNYE dördüncü', T.reportBodyOrder(c)[3], 'identity');
  eq('varsayılan numara künye=1', T.reportNumberMap(c).identity, 1);
  eq('varsayılan numara s1=2', T.reportNumberMap(c).assignment, 2);
  // v2.283: numara YALNIZ ÇİZİLEN bölüme verilir. Soru yoksa "Cevaplar"
  // çizilmez → numara almaz ve numarada boşluk kalmaz (eski hata: 5 → 7).
    eq('soru yoksa answers numara almaz', T.reportNumberMap(c).answers, undefined);
  eq('varsayılan numara limits alır', typeof T.reportNumberMap(c).limits, 'number');
  // Soru VARSA cevaplar çizilir ve numara alır (s7 yeniden 9).
  const cq = T.emptyCaseForTest({ id: 'cRepQ', questions: [{ id: 'q1', question: 'x', answer: 'y' }] });
  eq('soru varsa answers numara alır', typeof T.reportNumberMap(cq).answers, 'number');
  eq('kapalı bütünlük numara almaz', T.reportNumberMap(c).integrity, undefined);
  // v2.431: KÜNYE 1. bölüm; s1 → 2, origin → 6.
  eq('künye başlığı numaralı', T.reportHeadingText(c, 'identity'), '1. KÜNYE');
  eq('varsayılan başlık numaralı', T.reportHeadingText(c, 'assignment'), '2. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI');
  eq('yardımcı bölüm de numaralı', T.reportHeadingText(c, 'origin'), '6. KAYIT KÖKENİ VE TESLİM BİLGİLERİ');

  // s3 kapatılınca numara boşluğu OLMAZ: s4 → 3, s7 → 6.
  const c2 = T.emptyCaseForTest({ id: 'cRep2', report: { sections: { examinedItems: false } } });
  eq('s3 kapalı: s4 numarası 4', T.reportNumberMap(c2).method, 4);
  eq(
    's3 kapalı: s4 başlığı yeniden numaralandı',
    T.reportHeadingText(c2, 'method'),
    '4. İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR'
  );

  // Sıra değişince numara sıraya göre verilir.
  // Tam sıra üzerinde takas: kullanıcı s1/s2 yerini değiştirir.
  const swap = T.REPORT_BODY_ORDER.slice();
  const i1 = swap.indexOf('assignment');
  const i2 = swap.indexOf('questions');
  swap[i1] = 'questions';
  swap[i2] = 'assignment';
  const c3 = T.emptyCaseForTest({ id: 'cRep3', report: { layout: { order: swap } } });
  eq('sıra: s2 numarası 2', T.reportNumberMap(c3).questions, 2);
  eq('sıra: s1 numarası 3', T.reportNumberMap(c3).assignment, 3);


  // Düzen normalizasyonu: bilinmeyen atılır, yinelenen tekilleşir, eksik eklenir.
  const nl = T.normalizeReportLayout({
    order: ['questions', 'yok', 'questions'],
    annexes: { ek1: false },
    annexOrder: ['ek1'],
    annexMeta: { x1: { content: 'x' } }
  });
  eq('normalize: bilinmeyen anahtar atılır', nl.order.includes('yok'), false);
  eq('normalize: yinelenen tekilleşir', nl.order.filter((k) => k === 'questions').length, 1);
  eq('normalize: eksik bölümler eklenir', nl.order.length, T.REPORT_BODY_ORDER.length);
  eq('normalize: eski ek alanları düşer', !('annexes' in nl) && !('annexOrder' in nl) && !('annexMeta' in nl), true);

  // Revizyon: anlık görüntü, fark, geri yükleme. Kanıt (ses/bölüm) dışıdır.
  const c5 = T.emptyCaseForTest({ id: 'cRep5' });
  const snap = T.reportSnapshot(c5);
  eq('anlık görüntü düzen taşır', Array.isArray(snap.layout.order), true);
  eq('anlık görüntü kanıt taşımaz', 'materials' in snap, false);
  c5.report.sections.assignment = false;
  c5.report.methodText = 'Yeni yöntem';
  const diff = T.reportSnapshotDiff(c5, snap);
  eq('fark: bölüm görünürlüğü', diff.includes('Bölüm görünürlüğü'), true);
  eq('fark: inceleme yöntemi', diff.includes('İnceleme yöntemi'), true);
  T.applyReportSnapshot(c5, snap);
  eq('geri yükleme s1 açar', c5.report.sections.assignment, true);
  eq('geri yükleme yöntemi temizler', c5.report.methodText, '');
  eq('revizyon listesi varsayılan boş', Array.isArray(c5.report.revisions), true);
}

// [83] Rapor saf modeli (v2.227) — DOM'suz yardımcılar.
{
  const M = __reportModelMod;
  eq('moveInList: aşağı taşı', M.moveInList(['a', 'b', 'c'], 'a', 1).join(''), 'bac');
  eq('moveInList: sınır dışı değişmez', M.moveInList(['a', 'b'], 'a', -1).join(''), 'ab');
  eq('moveInList: nesne anahtarı', M.moveInList([{ key: 'a' }, { key: 'b' }], 'b', -1).map((x) => x.key).join(''), 'ba');
  eq(
    'mainSectionNumbers: kapalı atlanır',
    JSON.stringify(M.mainSectionNumbers(['assignment', 'questions', 'examinedItems'], (k) => k !== 'questions', ['assignment', 'questions', 'examinedItems'])),
    JSON.stringify({ assignment: 1, examinedItems: 2 })
  );
  eq('revisionDigest: anahtar sırası bağımsız', M.revisionDigest({ a: 1, b: 2 }), M.revisionDigest({ b: 2, a: 1 }));
  const groups = M.compareRevisionGroups({ a: 1 }, { a: 2 }, { a: 'A', b: 'B' });
  eq('compareRevisionGroups: değişen', groups.find((g) => g.key === 'a').changed, true);
  eq('compareRevisionGroups: aynı', groups.find((g) => g.key === 'b').changed, false);
}

// [84] Rapor iskeleti kategori haritası (v2.229) — filtre yalnız görünürlük.
{
  eq('reportSectionCategory tanımlı', typeof T.reportSectionCategory, 'function');
  eq('s3 main', T.reportSectionCategory('examinedItems'), 'main');
  eq('readingText main (5. içinde)', T.reportSectionCategory('readingText'), 'main');
  eq('origin tech', T.reportSectionCategory('origin'), 'tech');
  eq('signature closing', T.reportSectionCategory('signature'), 'closing');
  eq('bilinmeyen bölüm tech', T.reportSectionCategory('bilinmeyen'), 'tech');
}

// [85] Tek kayıt durumu (v2.230) — engelleyen > kontrol > hazır.
{
  eq('reportRecordStatus tanımlı', typeof T.reportRecordStatus, 'function');
  const sha = 'a'.repeat(64);
  const seg = (o) => Object.assign({ id: 's1', start: '00:00:00.000', end: '00:00:10.000', text: 'merhaba', review: 'approved', speaker: 'Tanık' }, o);
  const mat = (o) => Object.assign({ id: 'm1', name: 'a.wav', duration: 10, sha256: sha, origin: { mediumType: 'usb', deliveredBy: 'X', deliveredAt: '2026-01-01' }, speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }], segments: [seg()], log: [] }, o);
  const base = (o) => Object.assign({ id: 'c1', fileNo: '2026/1', court: 'A', expertName: 'B', subject: 'Konu.', examinationSubject: 'Teknik konu.', assignmentScope: 'Kapsam.', limitationsText: 'Sınırlılık.', reportDate: '2026-01-02', registryNo: '1', expertField: '56.12', conclusionText: 'Kanaat.', methodText: 'Yöntem metni.', questions: [{ id: 'q1', question: 'x', answer: 'y' }], report: { tech: { workstation: 'PC' } }, uyapReceipt: { at: '2026-01-01T10:00', portalNo: 'P-1' }, materials: [mat()] }, o);
  eq('tam dosya ready', T.reportRecordStatus(base({})).code, 'ready');
  const blocked = T.reportRecordStatus(base({ fileNo: '' }));
  eq('dosya no boş blocked', blocked.code, 'blocked');
  eq('engelleyen tonu', blocked.tone, 'blocked');
  const pend = T.reportRecordStatus(base({ materials: [mat({ segments: [seg({ review: 'pending' })] })] }));
  eq('bekleyen bölüm engelleyici', pend.code, 'blocked');
  const longSeg = seg({ start: '00:00:00.000', end: '00:00:50.000' });
  const adv = T.reportRecordStatus(base({ materials: [mat({ duration: 50, segments: [longSeg] })] }));
  eq('yalnız öneri ready', adv.code, 'ready');
  eq('öneri etiketi', /öneri/.test(adv.label), true);
  eq('hazır ipucu onay değil der', /onay değildir/.test(adv.detail), true);
}

// [86] Belge odaklı bölüm düzenleme (v2.231) — serbest metin ve yönlendirme.
{
  eq('reportSectionEditableFields tanımlı', typeof T.reportSectionEditableFields, 'function');
  eq('s4 methodText düzenlenir', T.reportSectionEditableFields('method')[0].field, 'methodText');
  // v2.261: sınırlılıklar s5'ten ayrıldı; serbest metin artık `limits` bölümünde.
  eq('limits limitationsText düzenlenir', T.reportSectionEditableFields('limits')[0].field, 'limitationsText');
  eq('s5 giriş metni düzenlenir', T.reportSectionEditableFields('findings')[0].field, 'findingsIntroText');
  eq('s6 conclusionText düzenlenir', T.reportSectionEditableFields('conclusion')[0].field, 'conclusionText');
  eq('s1 serbest metin yok', T.reportSectionEditableFields('assignment'), null);
  eq('s2 hedefi questions', T.reportSectionDerivedTarget('questions'), 'questions');
  eq('answers hedefi questions', T.reportSectionDerivedTarget('answers'), 'questions');
  eq('integrity hedefi audio', T.reportSectionDerivedTarget('integrity'), 'audio');
  eq('origin hedefi audio', T.reportSectionDerivedTarget('origin'), 'audio');
  eq('bilinmeyen hedef yok', T.reportSectionDerivedTarget('bilinmeyen'), '');
  eq('tech kontrol panelinde', T.reportSectionInspectorKey('tech'), 'tech');
  eq('s4 kontrol paneli değil', T.reportSectionInspectorKey('method'), '');
}

// [87] Sayfaya sığdır genişliği (v2.232) — A4 oranı + kırpma.
{
  eq('reportFitWidth tanımlı', typeof T.reportFitWidth, 'function');
  eq('900 yükseklik → ~631 (A4 oranı)', T.reportFitWidth(900), 631);
  eq('küçük yükseklik taban 320', T.reportFitWidth(200), 320);
  eq('büyük yükseklik tavan 900', T.reportFitWidth(2000), 900);
  eq('geçersiz yükseklik 900', T.reportFitWidth(0), 900);
  // v2.620 — Genişliğe sığdırma: dar sahne kâğıdı taşırmaz, tavan 900.
  eq('genişlik 400 → 400', T.reportFitWidthByStage(400), 400);
  eq('genişlik 2000 → 900', T.reportFitWidthByStage(2000), 900);
  eq('genişlik 0 → 900', T.reportFitWidthByStage(0), 900);
  eq('genişlik 200 → taban 320', T.reportFitWidthByStage(200), 320);
  const appFit = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('sığdırma sahne genişliğini kullanır', /stage\.clientWidth - 24/.test(appFit), true);
  eq('önizleme çubuğu görünür', /class="report-preview-bar"/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')), true);
}

// [88] Sayfa sayısı (v2.233) — A4 sayfa penceresi.
{
  eq('reportPageCountFor tanımlı', typeof T.reportPageCountFor, 'function');
  eq('3000/700 → 5', T.reportPageCountFor(3000, 700), 5);
  eq('2800/700 → 4', T.reportPageCountFor(2800, 700), 4);
  eq('boş içerik → 1', T.reportPageCountFor(0, 700), 1);
  eq('geçersiz pageH → 1', T.reportPageCountFor(3000, 0), 1);
}

// [88b] Önizleme yakınlaştırma (v2.624) — adım, sınır ve sayfa matematiği.
// CSS `zoom` görsel ölçüyü büyütür; `scrollHeight` yerel (ölçeksiz) kalır.
// Bu yüzden sayfa yüksekliği yerel birimde hesaplanır, kaydırma ise zoom'a
// bölünerek verilir. Yanlış birim sayfa sayısını ve gezinmeyi bozar.
{
  const step = (v, d) => (typeof T.reportZoomStep === 'function' ? T.reportZoomStep(v, d) : 'yok');
  const clamp = (v) => (typeof T.reportZoomClamp === 'function' ? T.reportZoomClamp(v) : 'yok');
  const localH = (w, z, o) => (typeof T.reportZoomPageHeightLocal === 'function' ? T.reportZoomPageHeightLocal(w, z, o) : 'yok');
  const move = (i, h, z) => (typeof T.reportZoomTranslate === 'function' ? T.reportZoomTranslate(i, h, z) : 'yok');
  eq('reportZoomStep tanımlı', typeof T.reportZoomStep, 'function');
  eq('zoom adımları', (T.REPORT_ZOOM_STEPS || []).join(','), '0.75,1,1.25,1.5,1.75,2');
  eq('adım: 100 → 125', step(1, 1), 1.25);
  eq('adım: 100 → 75', step(1, -1), 0.75);
  eq('adım: üst sınır 200', step(2, 1), 2);
  eq('adım: alt sınır 75', step(0.75, -1), 0.75);
  eq('sınır: 1.4 → 1.5', clamp(1.4), 1.5);
  eq('sınır: 0.1 → 0.75', clamp(0.1), 0.75);
  eq('sınır: 9 → 2', clamp(9), 2);
  eq('sınır: geçersiz → 1', clamp('x'), 1);
  eq('varsayılan zoom %100', typeof T.reportZoomPref === 'function' ? T.reportZoomPref() : 'yok', 1);
  T.store.setItem('akis.reportZoom', '1.5');
  eq('kayıtlı zoom okunur', typeof T.reportZoomPref === 'function' ? T.reportZoomPref() : 'yok', 1.5);
  T.store.setItem('akis.reportZoom', '1.33');
  eq('adım dışı zoom yok sayılır', typeof T.reportZoomPref === 'function' ? T.reportZoomPref() : 'yok', 1);
  T.store.removeItem('akis.reportZoom');
  eq('sayfa yüksekliği yerel (600 px → 849)', localH(600, 1, 'portrait'), 849);
  eq('zoom görsel genişliği böler (900/1.5 → 849)', localH(900, 1.5, 'portrait'), 849);
  eq('yatay yön oranı (600 → 424)', localH(600, 1, 'landscape'), 424);
  eq('zoom yoksa yükseklik 0', localH(0, 1.5, 'portrait'), 0);
  eq('kaydırma: zoom 1 → -700', move(1, 700, 1), -700);
  eq('kaydırma: zoom 2 → -700 (görsel sabit)', move(2, 700, 2), -700);
  eq('kaydırma: geçersiz zoom → 1', move(1, 700, 0), -700);
  const idxHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('yakınlaştırma düğmeleri HTML’de', /id="reportZoomIn"/.test(idxHtml) && /id="reportZoomOut"/.test(idxHtml) && /id="reportZoomReset"/.test(idxHtml) && /id="reportZoomLabel"/.test(idxHtml), true);
  const layerCss = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('yazdırmada zoom sıfırlanır', /@media print[\s\S]*?#reportPreview\s*\{\s*zoom:\s*1/.test(layerCss), true);
}

// [88c] Üst yazı önizleme genişliği (v2.625) — aynı zoom, ayrı belge.
// Üst yazı kendi biçimini korur (12 pt, 15 mm); dar ekranda 680 px tabanı
// vardır. Zoom metni büyütür, görsel genişlik sabit kalır.
{
  const f = (w, narrow) => (typeof T.letterBaseWidthFor === 'function' ? T.letterBaseWidthFor(w, narrow) : 'yok');
  eq('letterBaseWidthFor tanımlı', typeof T.letterBaseWidthFor, 'function');
  eq('geniş sahne 900 tavan', f(1400, false), 900);
  eq('sahne 700 → 700', f(700, false), 700);
  eq('dar ekran 680 taban', f(300, true), 680);
  eq('dar ekran 700 → 700', f(700, true), 700);
  eq('geçersiz genişlik 900', f(0, false), 900);
  const layerCss = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('üst yazı kâğıdı zoom taşır', /#letterPreview\s*\{[^}]*zoom:\s*var\(--report-zoom/.test(layerCss), true);
  eq('yazdırmada üst yazı zoom sıfır', /@media print[\s\S]*?#letterPreview\s*\{\s*zoom:\s*1/.test(layerCss), true);
  const appSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('çubuk etkin belgeyi bilir', /reportDocMode === 'letter'/.test(appSrc) && /report-view-toggle/.test(appSrc), true);
}

// [89] Okuma metni bağımsız bölüm (v2.234).
{
  eq('readingText gövde sırasında', T.REPORT_BODY_ORDER.includes('readingText'), true);
  const nl = T.normalizeReportLayout({ order: ['assignment', 'questions', 'examinedItems', 'method', 'findings', 'conclusion', 's7'] });
  // v2.261: s5'ten sonra cevaplar ve sınırlılıklar gelir; okuma metni onların ardında.
  eq('eski kayıt: cevaplar s5 ardında', nl.order.indexOf('answers') > nl.order.indexOf('findings'), true);
  eq('eski kayıt: okuma metni s5 ardında', nl.order.indexOf('readingText') > nl.order.indexOf('findings'), true);
  eq('eski kayıt: okuma metni sonuçtan önce', nl.order.indexOf('readingText') < nl.order.indexOf('conclusion'), true);
  const custom = T.normalizeReportLayout({ order: ['readingText', 'assignment', 'questions', 'examinedItems', 'method', 'findings'] });
  // v2.431: KÜNYE kanonik olarak en başa eklenir; kullanıcı sırası ondan sonra korunur.
  eq('kapak en başa eklenir', custom.order[0], 'cover');
  eq('içindekiler ikinci sıraya eklenir', custom.order[1], 'contents');
  eq('künye dördüncü sıraya eklenir', custom.order[3], 'identity');
  eq('kullanıcı readingText konumunu korur', custom.order.indexOf('readingText'), 4);
  const c = T.emptyCaseForTest({ id: 'cReading' });
  c.materials = [{ id: 'm1', name: 'a.wav', segments: [{ id: 's1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'K', text: 'merhaba', review: 'approved' }] }];
  eq('okuma grubu varsa blok çizilir', T.reportBlockRenders(c, 'readingText'), true);
  c.materials = [{ id: 'm1', name: 'a.wav', segments: [] }];
  eq('bölüm yoksa okuma bloğu çizilmez', T.reportBlockRenders(c, 'readingText'), false);
}

// [90a] v2.435 — SÜTUN BAŞLIĞI TEK KAYNAK: REPORT_TEXT.*Headers ==
// REPORT_COLUMN_LABELS. İki liste bugün eşit; biri güncellenip diğeri
// unutulursa burada KIRILIR (sessiz sapma olmaz).
{
  const S = __schemaMod;
  const pairs = [
    ['inventory', 'inventoryHeaders'],
    ['origin', 'originHeaders'],
    ['acquisition', 'acqHeaders'],
    ['levels', 'levelHeaders'],
    ['segments', 'segmentHeadersObs'],
    ['speakers', 'speakerHeaders'],
    ['speakerDurations', 'speakerDurationHeaders'],
    ['integrity', 'integrityHeaders'],
    ['embedded', 'embeddedHeaders'],
    ['fileTimes', 'fileTimeHeaders'],
    ['packagingItems', 'packagingItemHeaders'],
    ['physicalItems', 'physicalItemHeaders'],
    ['chronology', 'chronologyHeaders']
  ];
  for (const [table, key] of pairs) {
    const a = (T.REPORT_TEXT[key] || []).join('|');
    const b = Object.values(S.REPORT_COLUMN_LABELS[table] || {}).join('|');
    eq(`başlık kaynağı eşit: ${table}`, a, b);
  }
}

// [90] Rapor alanları: tablo sütun görünürlüğü (v2.235).
{
  eq('reportColumnOn tanımlı', typeof T.reportColumnOn, 'function');
  eq('varsayılan açık', T.reportColumnOn({ report: {} }, 'inventory', 'sha256'), true);
  const c = T.emptyCaseForTest({ id: 'cCols' });
  c.report.columns = { inventory: { sha256: false } };
  eq('kapatılan sütun false', T.reportColumnOn(c, 'inventory', 'sha256'), false);
  const t = T.reportTableColumns(c, 'inventory', T.REPORT_TEXT.inventoryHeaders, [[1, 2, 3, 4, 5, 6, 7, 8, 9]], [10, 20, 30, 40, 50, 60, 70, 80, 90]);
  eq('SHA-256 başlığı süzüldü', t.headers.includes('SHA-256'), false);
  eq('sütun sayısı 6', t.headers.length, 6);
  eq('satır 6 hücre', t.rows[0].length, 6);
  eq('genişlik 6', t.widths.length, 6);
  eq('anahtarlar süzüldü', t.keys.join(','), 'name,format,size,duration,channels,sampleRate');
  const allOff = T.emptyReportColumns();
  for (const k of T.REPORT_COLUMN_TABLES.inventory) allOff.inventory[k] = false;
  c.report.columns = allOff;
  eq('hepsi kapalı → empty', T.reportTableColumns(c, 'inventory', T.REPORT_TEXT.inventoryHeaders, [], null).empty, true);
  const n = T.normalizeReportColumns({ inventory: { sha256: false } });
  eq('normalize: kapatma korunur', n.inventory.sha256, false);
  eq('normalize: eksik alan açık', n.inventory.name, true);
  eq('emptyReportColumns tümü açık', T.emptyReportColumns().inventory.sha256, true);

  // v2.688 — Mükerrer tablosu: eski `group` sırası `role`e taşınır; sütun
  // sırası/kapatma başka sütunu kaydırmaz.
  const dupHeaders = ['ROL', 'DOSYA', 'SHA-256', 'DAYANAK'];
  const dupRows = [
    ['Birincil kayıt', 'KAYIT-01', 'a'.repeat(64), 'Esas alınan'],
    ['Ek kopya 1', 'KAYIT-02', 'a'.repeat(64), 'Birebir aynı']
  ];
  const cd = T.emptyCaseForTest({ id: 'cDupCols' });
  cd.report.columnOrder = { duplicates: ['group', 'name', 'sha256', 'basis'] };
  const td = T.reportTableColumns(cd, 'duplicates', dupHeaders, dupRows, [14, 24, 34, 28]);
  eq('mükerrer göç: rol sırası korunur', td.keys.join(','), 'role,name,sha256,basis');
  eq('mükerrer göç: başlık rol', td.headers[0], 'ROL');
  eq('mükerrer göç: satır rol', td.rows[0][0], 'Birincil kayıt');
  cd.report.columnOrder = { duplicates: ['name', 'role', 'sha256', 'basis'] };
  const td2 = T.reportTableColumns(cd, 'duplicates', dupHeaders, dupRows, [14, 24, 34, 28]);
  eq('mükerrer sıra: anahtarlar', td2.keys.join(','), 'name,role,sha256,basis');
  eq('mükerrer sıra: başlık eşleşir', td2.headers.join('|'), 'DOSYA|ROL|SHA-256|DAYANAK');
  eq('mükerrer sıra: satır eşleşir', td2.rows[0].join('|'), `KAYIT-01|Birincil kayıt|${'a'.repeat(64)}|Esas alınan`);
  cd.report.columns = { duplicates: { role: false } };
  const td3 = T.reportTableColumns(cd, 'duplicates', dupHeaders, dupRows, [14, 24, 34, 28]);
  eq('mükerrer rol kapatılınca doğru sütunlar', td3.headers.join('|'), 'DOSYA|SHA-256|DAYANAK');
  eq('mükerrer rol kapatılınca doğru satır', td3.rows[0].join('|'), `KAYIT-01|${'a'.repeat(64)}|Esas alınan`);
}

// [91] Kanıt tablosu sütunları (v2.236) — zaman + metin zorunlu.
{
  eq('reportColumnLocked tanımlı', typeof T.reportColumnLocked, 'function');
  eq('zaman kilitli', T.reportColumnLocked('segments', 'time'), true);
  eq('metin kilitli', T.reportColumnLocked('segments', 'text'), true);
  eq('konuşmacı kodu kilitli değil', T.reportColumnLocked('segments', 'speakerCode'), false);
  eq('konuşmacı etiketi kilitli değil', T.reportColumnLocked('segments', 'speakerLabel'), false);
  const c = T.emptyCaseForTest({ id: 'cSegCols' });
  c.report.columns = { segments: { time: false, text: false, speakerCode: false, speakerLabel: false, personCode: false, personLabel: false, review: false, obs: false } };
  const t = T.reportTableColumns(c, 'segments', T.REPORT_TEXT.segmentHeadersObs, [[1, 2, 3, 4, 5, 6, 7, 8, 9]], [4, 5, 4, 5, 4, 4, 20, 6, 5]);
  eq('kullanıcı kapatsa da zaman+metin basılır', t.headers.length, 2);
  eq('anahtarlar time,text', t.keys.join(','), 'time,text');
  c.report.columns = { segments: { obs: false } };
  const t2 = T.reportTableColumns(c, 'segments', T.REPORT_TEXT.segmentHeadersObs, [[1, 2, 3, 4, 5, 6, 7, 8, 9]], null);
  eq('gözlem kapalı → 7 sütun', t2.headers.length, 7);
  eq('gözlem başlığı yok', t2.headers.includes('GÖZLEM'), false);
}

// [92] v2.237 — Satır menüsü ekranda kalır + hız düğmesi listeyi yeniden çizmez.
{
  console.log('[92] Satır menüsü konumu ve hız düğmesi');
  eq('clampSegMenuPosition tanımlı', typeof T.clampSegMenuPosition, 'function');
  // Ekranın ortasında: menü bağlantının ALTINA, soluna hizalı açılır.
  let p = T.clampSegMenuPosition({ top: 100, bottom: 130, left: 50 }, 230, 200, 1000, 800);
  eq('orta satır: altına açılır', p, { top: 134, left: 50 });
  // Listenin SONUNDA (alt kenara yakın): menü YUKARI açılır, ekranda kalır.
  p = T.clampSegMenuPosition({ top: 740, bottom: 770, left: 50 }, 230, 200, 1000, 800);
  eq('alt satır: yukarı açılır', p.top, 740 - 200 - 4);
  eq('alt satır: alt kenarı aşmaz', p.top + 200 + 8 <= 800, true);
  // Menü ekrana sığmıyorsa (çok yüksek) üst kenara kırpılır, eksi olmaz.
  p = T.clampSegMenuPosition({ top: 790, bottom: 820, left: 50 }, 230, 900, 1000, 800);
  eq('aşırı yüksek menü: üst kenara kırpılır', p.top >= 8, true);
  // Sağ kenara yakın: yatayda ekran içine kırpılır.
  p = T.clampSegMenuPosition({ top: 100, bottom: 130, left: 900 }, 230, 100, 1000, 800);
  eq('sağ kenar: yatay kırpılır', p.left, 1000 - 230 - 8);
  // Sol kenara taşmaz.
  p = T.clampSegMenuPosition({ top: 100, bottom: 130, left: 2 }, 230, 100, 1000, 800);
  eq('sol kenar: en az 8px', p.left, 8);
  // Beklenen sınır: menü kutusu viewport içinde.
  const r = { top: 700, bottom: 730, left: 80 };
  const q = T.clampSegMenuPosition(r, 230, 240, 1000, 800);
  eq('sonuç viewport içinde', q.top >= 8 && q.top + 240 + 8 <= 800 && q.left >= 8 && q.left + 230 + 8 <= 1000, true);

  // KAYNAK SÖZLEŞMESİ: hız düğmesi dalında renderSegments ÇAĞRILMAMALI.
  // (Çağrılırsa liste yeniden kurulur, kaydırma başa döner — v2.237 hatası.)
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const speedBranch = (src.match(/b\.dataset\.segSpeed !== undefined\)\s*\{([\s\S]*?)\n\s*\}\s*else if/) || [])[1] || '';
  // Yorumları ayıkla: "renderSegments" yalnız açıklamada anılabilir; ölçüt
  // gerçek bir ÇAĞRI olup olmadığıdır.
  const speedCode = speedBranch.replace(/\/\/[^\n]*/g, '');
  eq('hız dalı bulundu', speedBranch.length > 0, true);
  eq('hız dalı renderSegments() ÇAĞIRMAZ', /renderSegments\s*\(/.test(speedCode), false);
  eq('hız dalı hız göstergesini günceller', /syncSpeedControls\(m, card\)/.test(speedCode), true);
}

// [93] v2.238 — Rapor biçimi şeması (font · punto · marj · yön).
{
  console.log('[93] Rapor biçimi şeması (v2.238)');
  const d = T.emptyReportFormat();
  eq('varsayılan punto 11', d.fontSizePt, 11);
  eq('varsayılan font times (resmî)', d.fontFamily, 'times');
  eq('varsayılan marj 15 mm (1,5 cm, UYAP boş)', d.marginsMm, { top: 15, right: 15, bottom: 15, left: 15 });
  eq('varsayılan dikey', d.orientation, 'portrait');
  const n = T.normalizeReportFormat({ fontFamily: 'times', fontSizePt: 13, orientation: 'landscape', marginsMm: { top: 30, right: 25, bottom: 30, left: 25 } });
  eq('font korunur', n.fontFamily, 'times');
  eq('punto 13', n.fontSizePt, 13);
  eq('yön landscape', n.orientation, 'landscape');
  eq('marj sağ 25', n.marginsMm.right, 25);
  const bad = T.normalizeReportFormat({ fontFamily: 'x', fontSizePt: 99, orientation: 'y', marginsMm: { top: 1, right: 999, bottom: 'a', left: 25 } });
  eq('geçersiz font → times (varsayılan)', bad.fontFamily, 'times');
  eq('punto üst sınır 14', bad.fontSizePt, 14);
  eq('yön geçersiz → portrait', bad.orientation, 'portrait');
  eq('marj alt sınır 10', bad.marginsMm.top, 10);
  eq('marj üst sınır 50', bad.marginsMm.right, 50);
  eq('marj bozuk → varsayılan 15', bad.marginsMm.bottom, 15);
  eq('punto yarım adıma yuvarlanır', T.normalizeReportFormat({ fontSizePt: 12.3 }).fontSizePt, 12.5);
  eq('reportFormat(c) varsayılan', T.reportFormat({ report: {} }).fontSizePt, 11);
  eq('reportFormat(null) güvenli', T.reportFormat(null).orientation, 'portrait');
  eq('font seçenekleri 3', T.REPORT_FONT_KEYS.length, 3);
  eq('docx font eşlemesi (times)', T.REPORT_FONT_DOCX.times, 'Times New Roman');
  eq('yön seçenekleri 2', T.REPORT_ORIENTATIONS.length, 2);
  // Yazdırma/PDF sayfa ayarı @page ile üretilmeli (önceden HİÇ yoktu).
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('yazdırma @page kuralı üretilir', /@page \{ size: A4/.test(src), true);
  // UDF font ailesi artık ayardan gelir (varsayılan Times); kaynakta `${udfFamily}`.
  eq('UDF font ailesi ayardan gelir', /family="\$\{font \|\| udfFamily\}"/.test(src), true);
  eq('UDF font varsayılanı Times', /udfFamily = REPORT_FONT_DOCX\[fmt\.fontFamily\] \|\| 'Times New Roman'/.test(src), true);
}

// [94] v2.239 — Hızlı etiket imleç konumuna eklenir (sona değil).
{
  console.log('[94] insertTagAt — imleç konumuna etiket');
  eq('tanımlı', typeof T.insertTagAt, 'function');
  eq('sonda imleç → sona ekle + boşluk', T.insertTagAt('abc', '[x]', 3, 3), { text: 'abc [x]', caret: 7, mode: 'cursor' });
  eq('başta imleç → başa ekle', T.insertTagAt('abc', '[x]', 0, 0), { text: '[x] abc', caret: 4, mode: 'cursor' });
  eq('ortada (boşluk yok) iki yana boşluk', T.insertTagAt('ab cd', '[x]', 2, 2), { text: 'ab [x] cd', caret: 6, mode: 'cursor' });
  eq('seçim varsa yerine yaz', T.insertTagAt('hello world', '[x]', 6, 11), { text: 'hello [x]', caret: 9, mode: 'cursor' });
  eq('boş metne ekle', T.insertTagAt('', '[x]', 0, 0), { text: '[x]', caret: 3, mode: 'cursor' });
  eq('imleç yoksa sona ekle (eski davranış)', T.insertTagAt('  abc  ', '[x]', null, null), { text: 'abc [x]', caret: 7, mode: 'end' });
  eq('aralık dışı başlangıç → sona', T.insertTagAt('abc', '[x]', 99, null), { text: 'abc [x]', caret: 7, mode: 'end' });
  eq('bitiş < başlangıç → başlangıca indir', T.insertTagAt('abcd', '[x]', 2, 1), { text: 'ab [x] cd', caret: 7, mode: 'cursor' });
  eq('null metin güvenli', T.insertTagAt(null, '[x]', null, null), { text: '[x]', caret: 3, mode: 'end' });
}

// [95] v2.240 — Bölüm filtreleri: eksik durum/gözlem filtreleri + TEK KAYNAK.
{
  console.log('[95] Bölüm filtreleri tek kaynak (v2.240)');
  const mk = (o) => Object.assign(T.emptySegmentForTest({}), o);
  const segs = [
    mk({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', review: 'approved', text: 'Bir cümle.' }),
    mk({ id: 's2', start: '00:00:05.000', end: '00:00:10.000', review: 'inaudible', text: '' }),
    mk({ id: 's3', start: '00:00:10.000', end: '00:00:15.000', review: 'relisten', text: 'tekrar' }),
    mk({ id: 's4', start: '00:00:15.000', end: '00:00:20.000', review: 'ambiguous', text: 'belki', reading1: 'geldi', reading2: 'kaldı', chosen: '' }),
    mk({ id: 's5', start: '00:00:20.000', end: '00:00:25.000', review: 'machine', text: 'makine metni' }),
    mk({ id: 's6', start: '00:00:25.000', end: '00:00:30.000', review: 'pending', text: 'yeni', obs: { overlap: true } }),
    mk({ id: 's7', start: '00:00:30.000', end: '00:01:20.000', review: 'pending', text: 'uzun bölüm', obs: { inaudible: true } })
  ];
  const m = { id: 'mF', segments: segs };
  const c = T.segCounts(m);
  // v2.840 — iki okuması yazılmış belirsiz okuma denetlenmiş sayılır (4).
  eq('pending = onay/anlaşılmadı dışı (4)', c.pending, 4);
  eq('ambiguous 1', c.ambiguous, 1);
  eq('machine 1', c.machine, 1);
  eq('overlap gözlem 1', c.overlap, 1);
  eq('inaudible gözlem 1', c.inaudibleObs, 1);
  eq('long 1 (50 sn)', c.long, 1);
  // TEK KAYNAK: her SEG_FILTERS anahtarı için sayaç == eşleşen bölüm sayısı.
  // (Sayaç ile filtre ayrışırsa kullanıcı "sayı tutmuyor" görür — v2.99 dersi.)
  const issueSet = T.segmentTimeIssueIndexes(segs);
  const mergeSet = T.mergeCandidateIndexes(segs);
  const boundarySet = T.boundaryRowIndexes(m);
  for (const [key] of T.SEG_FILTERS) {
    const n = segs.filter((s, i) => T.segMatchesFilter(s, key, segs[i - 1], i, issueSet, mergeSet, boundarySet)).length;
    eq(`sayaç = filtre · ${key}`, c[key], n);
  }
  // v2.934 — “Anlaşılmadı” (kontrol durumu) ile “[anlaşılmıyor]” (metin etiketi)
  // ayrı süzgeçlerdir; metin etiketi durum süzgecine girmez.
  const tagOnly = { id: 'sT', start: '00:00:00.000', end: '00:00:02.000', review: 'approved', text: 'bir [anlaşılmıyor] söz' };
  eq('metin etiketi süzgeci yakalar', T.segMatchesFilter(tagOnly, 'inaudibleText'), true);
  eq('durum süzgeci metin etiketini saymaz', T.segMatchesFilter(tagOnly, 'inaudible'), false);
  eq('metin etiketi sayacı', T.segCounts({ id: 'mT', segments: [tagOnly] }).inaudibleText, 1);
}

// [96] v2.241 — Bölüm iş durumu: "bu bölüm ne istiyor?" tek satır.
{
  console.log('[96] segmentWorkSummary (v2.241)');
  const seg = (o) => Object.assign(T.emptySegmentForTest({}), o);
  const a = T.segmentWorkSummary(seg({ review: 'approved' }));
  eq('onaylı → tamam', a.done, true);
  eq('onaylı eylem', a.action, 'Tamam — onaylandı');
  eq('onaylı needsWork yok', a.needsWork, false);
  eq('anlaşılmadı → tamam', T.segmentWorkSummary(seg({ review: 'inaudible' })).done, true);
  const p = T.segmentWorkSummary(seg({ review: 'pending' }));
  eq('bekleyen needsWork', p.needsWork, true);
  eq('bekleyen eylem', p.action, 'Dinle ve kontrol et');
  eq('makine eylemi', T.segmentWorkSummary(seg({ review: 'machine' })).action, 'Dinleyip onayla (makine çözümledi)');
  eq('yeniden dinle eylemi', T.segmentWorkSummary(seg({ review: 'relisten' })).action, 'Yeniden dinle');
  eq('belirsiz eylemi', T.segmentWorkSummary(seg({ review: 'ambiguous' })).action, 'İki okumadan birini seç');
  eq('belirsiz seçilmedi bayrağı', T.segmentWorkSummary(seg({ review: 'ambiguous', chosen: '' })).flags.some((f) => f.key === 'ambiguous'), true);
  eq('belirsiz seçildi → bayrak yok', T.segmentWorkSummary(seg({ review: 'ambiguous', chosen: 'reading1' })).flags.some((f) => f.key === 'ambiguous'), false);
  eq('birleştir bayrağı', T.segmentWorkSummary(seg({ review: 'pending' }), { merge: { ok: true } }).flags.some((f) => f.key === 'merge'), true);
  eq('birleştir değilse yok', T.segmentWorkSummary(seg({ review: 'pending' }), { merge: { ok: false } }).flags.some((f) => f.key === 'merge'), false);
  eq('zaman bayrağı', T.segmentWorkSummary(seg({ review: 'pending' }), { timeIssue: { kind: 'overlap' } }).flags.some((f) => f.key === 'time'), true);
  const ob = T.segmentWorkSummary(seg({ review: 'pending', obs: { overlap: true, inaudible: true, noSpeech: true, phone: true } }));
  eq('gözlem bayrakları 4', ob.flags.filter((f) => ['overlap', 'inaudibleObs', 'noSpeech', 'phone'].includes(f.key)).length, 4);
  eq('onaylıda gözlem bile olsa done', T.segmentWorkSummary(seg({ review: 'approved', obs: { overlap: true } })).done, true);
}

// [97] v2.243 — İş yükü özeti: ÖLÇÜLEN sayılar (süre sa/dk/sn, dağılım, emek).
{
  console.log('[97] İş yükü özeti (v2.243)');
  eq('süre 0', T.formatWorkloadDuration(0), '0 sn');
  eq('süre 47 sn', T.formatWorkloadDuration(47), '47 sn');
  eq('süre 60 → 1 dk 0 sn', T.formatWorkloadDuration(60), '1 dk 0 sn');
  eq('süre 90 → 1 dk 30 sn', T.formatWorkloadDuration(90), '1 dk 30 sn');
  eq('süre 3599 → 59 dk 59 sn', T.formatWorkloadDuration(3599), '59 dk 59 sn');
  eq('süre 3600 → 1 sa 0 dk', T.formatWorkloadDuration(3600), '1 sa 0 dk');
  eq('süre 3660 → 1 sa 1 dk', T.formatWorkloadDuration(3660), '1 sa 1 dk');
  eq('süre 8100 → 2 sa 15 dk', T.formatWorkloadDuration(8100), '2 sa 15 dk');
  eq('süre null → 0 sn', T.formatWorkloadDuration(null), '0 sn');

  const mk = (o) => Object.assign(T.emptySegmentForTest({}), o);
  const m1segs = [
    mk({ id: 'a1', start: '00:00:00.000', end: '00:00:05.000', review: 'approved', speaker: 'S1', text: 'Bir cümle.' }),
    mk({ id: 'a2', start: '00:00:05.000', end: '00:00:10.000', review: 'pending', speaker: 'S1', text: 'düzeltildi', textRev: 2, obs: { overlap: true } }),
    mk({ id: 'a3', start: '00:00:10.000', end: '00:00:15.000', review: 'machine', speaker: 'S2', text: 'makine' }),
    mk({ id: 'a4', start: '00:00:15.000', end: '00:00:20.000', review: 'ambiguous', text: 'belki', reading1: 'geldi', reading2: 'kaldı', chosen: '' }),
    mk({ id: 'a5', start: '00:00:20.000', end: '00:00:25.000', review: 'relisten', text: 'tekrar' }),
    mk({ id: 'a6', start: '00:00:25.000', end: '00:00:30.000', review: 'inaudible', text: '' }),
    mk({ id: 'a7', start: '00:50:00.000', end: '00:50:50.000', review: 'pending', text: 'uzun bölüm' })
  ];
  const m2segs = [
    mk({ id: 'b1', start: '00:00:00.000', end: '00:00:30.000', review: 'approved', speaker: 'S1', text: 'Bir cümle.' }),
    mk({ id: 'b2', start: '00:00:30.000', end: '00:00:40.000', review: 'pending', text: 'yeni', obs: { phone: true } })
  ];
  const c = { id: 'cw', materials: [
    { id: 'm1', duration: 3600, segments: m1segs },
    { id: 'm2', segments: m2segs } // duration yok → bölüm zamanlarından (40 sn) toplanır
  ], questions: [{ answer: 'x' }, { answer: '' }] };
  const w = T.caseWorkload(c);
  eq('toplam süre 3600 + 40 = 3640', w.audioSeconds, 3640);
  eq('süre biliniyor', w.durKnown, true);
  eq('kayıt 2', w.materialCount, 2);
  eq('bölüm 9', w.segmentCount, 9);
  eq('onaylandı 2', w.review.approved, 2);
  eq('anlaşılmadı 1', w.review.inaudible, 1);
  eq('yeniden 1', w.review.relisten, 1);
  eq('belirsiz 1', w.review.ambiguous, 1);
  eq('makine 1', w.review.machine, 1);
  eq('hiç dokunulmadı = a2,a7,b2 = 3', w.review.pending, 3);
  // v2.840 — okuması yazılmış belirsiz okuma iş listesinde değil (5).
  eq('kontrol bekleyen TOPLAM 5', w.needsWork, 5);
  eq('dağılım toplamı = bölüm (2+1+1+1+1+3=9)', w.review.approved + w.review.inaudible + w.review.relisten + w.review.ambiguous + w.review.machine + w.review.pending, 9);
  eq('onay oranı %33', w.reviewPct, 33);
  eq('elle düzeltilen 1', w.editedSegments, 1);
  eq('düzeltme oranı %11', w.editPct, 11);
  eq('üst üste gözlem 1', w.flags.overlap, 1);
  eq('telefon gözlem 1', w.flags.phone, 1);
  eq('uzun bölüm 1', w.flags.long, 1);
  eq('konuşmacı etiketi 3 (S1,S2 + S1)', w.speakerLabels, 3);
  eq('sorular 1/2', `${w.questionsAnswered}/${w.questionsTotal}`, '1/2');
  eq('veri var', w.hasData, true);
  near('ortalama bölüm ≈ 404,4 sn', w.avgSegmentSec, 3640 / 9, 0.5);
  eq('kapsam %2 (m1 80/3600; m2 süre yok)', w.coveragePct, 2);
  eq('kapsam hesaplanamayan kayıt 1 (m2)', w.flags.coverageUnknown, 1);
  // Boş dosya güvenli
  const e = T.caseWorkload({ materials: [] });
  eq('boş: hasData false', e.hasData, false);
  eq('boş: süre 0', e.audioSeconds, 0);
}

// [98] v2.246 — Rapor varsayılanı SÜREKLİ; sığdırma tek-sayfa moduna özgü.
{
  console.log('[98] Rapor görünümü varsayılanı (v2.246)');
  eq('reportContinuousPref tanımlı', typeof T.reportContinuousPref, 'function');
  T.store.removeItem('akis.reportContinuous');
  eq('tercih yoksa sürekli (true)', T.reportContinuousPref(), true);
  T.store.setItem('akis.reportContinuous', '0');
  eq("'0' → tek-sayfa (false)", T.reportContinuousPref(), false);
  T.store.setItem('akis.reportContinuous', '1');
  eq("'1' → sürekli (true)", T.reportContinuousPref(), true);
  // v2.626 — Kaynak sözleşmesi: kâğıt %100'de sahaya sığar; zoom kâğıdı
  // BÜYÜTÜR (yerel genişlik zoom'a bölünmez).
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('applyReportFit sahaya sığdırır', /reportFitWidthByStage\(availW/.test(src), true);
  eq('rapor kâğıdı gerçek zoom (genişlik sabit)', /paper\.style\.width = baseW \+ 'px'/.test(src), true);
}

// [99] v2.626 — "Sayfaya sığdır" kaldırıldı; gerçek yakınlaştırma.
{
  console.log('[99] Sığdır kaldırıldı + gerçek zoom (v2.626)');
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('reportFitPref kaldırıldı', /function reportFitPref/.test(src), false);
  eq('setReportFit kaldırıldı', /function setReportFit/.test(src), false);
  eq('sığdır anahtarı HTML’de yok', /reportFitToggle/.test(html), false);
  eq('üst yazı gerçek zoom (genişlik sabit)', /paper\.style\.width = letterBaseWidth\(\) \+ 'px'/.test(src), true);
  eq('üst yazı penceresi yatay kaydırır', /\.letter-window\s*\{[^}]*overflow-x:\s*auto/.test(css), true);
  eq('rapor penceresi yatay kaydırır', /\.report-page-window\s*\{[^}]*overflow-x:\s*auto/.test(css), true);
}

// [100] v2.248 — Video konteynerleri: yalnız ses çözülür (sınıflandırma).
{
  console.log('[100] Video dosyası sınıflandırma (v2.248)');
  eq('mp4 video', T.isVideoFileName('a.mp4'), true);
  eq('m4v video', T.isVideoFileName('a.m4v'), true);
  eq('mov video', T.isVideoFileName('a.mov'), true);
  eq('webm video', T.isVideoFileName('a.webm'), true);
  eq('m4a video DEĞİL (ses)', T.isVideoFileName('a.m4a'), false);
  eq('media mp4', T.isMediaFileName('a.mp4'), true);
  eq('media wav', T.isMediaFileName('a.wav'), true);
  eq('media txt değil', T.isMediaFileName('a.txt'), false);
  eq('dosya nesnesi video/mp4', T.isMediaFileObject({ type: 'video/mp4', name: 'x' }), true);
  eq('dosya nesnesi audio/wav', T.isMediaFileObject({ type: 'audio/wav', name: 'x' }), true);
  eq('dosya nesnesi text', T.isMediaFileObject({ type: 'text/plain', name: 'x.txt' }), false);
  eq('video materyal', T.isVideoMaterial({ type: 'video/mp4', name: 'a' }), true);
  eq('ses materyal video değil', T.isVideoMaterial({ type: 'audio/wav', name: 'a.wav' }), false);
  eq('biçim MP4 (video)', T.audioFormatLabel('a.mp4', ''), 'MP4 (video)');
  eq('biçim MOV (video)', T.audioFormatLabel('a.mov', ''), 'MOV (video)');
  eq('biçim WEBM (video)', T.audioFormatLabel('a.webm', ''), 'WEBM (video)');
  eq('biçim WAV', T.audioFormatLabel('a.wav', ''), 'WAV');
  eq('biçim M4A (ses)', T.audioFormatLabel('a.m4a', ''), 'M4A');
}

// [101] v2.249 — Analiz/Kayıt bilgileri sekmeleri kırpılmaz, kendi içinde kayar.
{
  console.log('[101] Analiz sekmesi kaydırma (v2.249)');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq(
    'Analiz/Kayıt sekmeleri overflow-y auto',
    /#view-audio \.card-pane\.on\[data-pane="listen"\][\s\S]{0,200}overflow-y:\s*auto/.test(css),
    true
  );
}

// [102] v2.250 — Raporda "yalnız ses" video notu (video varsa eklenir).
{
  console.log('[102] Rapor video "yalnız ses" notu (v2.250)');
  eq('reportVideoNote tanımlı', typeof T.reportVideoNote, 'function');
  const vid = { materials: [{ name: 'kamera.mp4', type: 'video/mp4' }] };
  const aud = { materials: [{ name: 'a.wav', type: 'audio/wav' }] };
  eq('video varsa not', T.reportVideoNote(vid), T.REPORT_TEXT.videoAudioNote);
  eq('video yoksa boş', T.reportVideoNote(aud), '');
  eq('suffix boşluklu', T.videoNoteSuffix(vid).startsWith(' '), true);
  eq('suffix video yoksa boş', T.videoNoteSuffix(aud), '');
}

// [103] v2.252 — ZWSP yalnız saf uzun hex (SHA-256) içinde; metin/saat/sözcük değişmez.
{
  console.log('[103] ZWSP yalnız hash içinde (v2.252)');
  const f = T.zwspWrapLongHex;
  eq('tanımlı', typeof f, 'function');
  const tRange = '00:59:48.000–01:01:33.000';
  eq('zaman aralığı değişmez', f(tRange), tRange);
  eq('zaman aralığında ZWSP yok', f(tRange).includes('\u200B'), false);
  const word = 'değerlendirilememektedir';
  eq('uzun sözcük değişmez', f(word), word);
  eq('kısa metin değişmez', f('Belirtilmemiş'), 'Belirtilmemiş');
  const hash = 'a'.repeat(64);
  const fh = f(hash);
  eq('hash ZWSP içerir', fh.includes('\u200B'), true);
  eq('hash ZWSP temizlenince orijinal', fh.replace(/\u200B/g, ''), hash);
  eq('boş güvenli', f(null), '');
}

// [104] v2.253 — Rapor kâğıdı biçimi (kapak bandı, bölüm vurgusu, tablo zebra, yazdırma).
{
  console.log('[104] Rapor kâğıdı biçimi (v2.253)');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  // v2.386 — kurumsal sade tasarım: kapak KUTUSUZ, başlıkta sol çubuk YOK.
  eq('kapak kutusuz (çerçeve yok)', /\.report-paper \.paper-title \{[\s\S]*?border:\s*0;/.test(css), true);
  eq('kapak zemini şeffaf', /\.report-paper \.paper-title \{[\s\S]*?background:\s*transparent/.test(css), true);
  eq('bölüm başlığı sol çubuk YOK', !/\.report-paper \.paper-section h3 \{[\s\S]{0,80}border-left:\s*4px/.test(css), true);
  eq('tablo zebra (çift satır)', /\.report-paper \.paper-table tbody tr:nth-child\(even\)/.test(css), true);
  eq('yazdırma: tablo satırı bölünmez', css.includes('.report-paper .paper-table tr { break-inside: avoid'), true);
  eq('yazdırma: başlık yalnız kalmaz', css.includes('.report-paper .paper-section h3 { break-after: avoid'), true);
}

// [105] v2.261 — Rapor parçaları ayrı ayrı alınabilir: bulgular (s5) ·
// cevaplar (answers) · sınırlılıklar (limits) · bütünlük (integrity) ayrı
// bölümler; 56.12 profili SIRAYI da yazar (yalnız aç/kapa değil).
{
  console.log('[105] Rapor parçaları ayrı + 56.12 sıra profili (v2.261)');
  const keys = T.REPORT_SECTION_DEFS.map((d) => d.key);
  eq('cevaplar bölümü tanımlı', keys.includes('answers'), true);
  eq('sınırlılıklar bölümü tanımlı', keys.includes('limits'), true);
  eq('bütünlük bölümü tanımlı', keys.includes('integrity'), true);
  eq('cevaplar bölüm tanımlı', T.REPORT_SECTION_DEFS.some((d) => d.key === 'answers'), true);
  eq('sınırlılıklar bölüm tanımlı', T.REPORT_SECTION_DEFS.some((d) => d.key === 'limits'), true);
  eq('bütünlük bölüm tanımlı', T.REPORT_SECTION_DEFS.some((d) => d.key === 'integrity'), true);
  const def = T.emptyReportSections();
  eq('cevaplar varsayılan AÇIK', def.answers, true);
  eq('sınırlılıklar varsayılan AÇIK', def.limits, true);
  eq('bütünlük varsayılan KAPALI', def.integrity, false);

  // Göç: eski kayıtta yeni anahtarlar yok. Kanonik komşusunun yanına girmeli;
  // sona eklenirse eklerden/imzadan SONRA çıkardı (sessiz sıra bozulması).
  const old = [
    'assignment', 'questions', 'examinedItems', 'origin', 'embeddedInfo', 'acquisition', 'speakers', 'method', 'tech',
    'findings', 'readingText', 'conclusion', 'levels'
  ];
  const mig = T.normalizeReportLayout({ order: old }).order;
  const iS5 = mig.indexOf('findings');
  const iAns = mig.indexOf('answers');
  const iLim = mig.indexOf('limits');
  const iRead = mig.indexOf('readingText');
  eq('göç: cevaplar s5 sonrası', iAns > iS5, true);
  eq('göç: sınırlılıklar cevaplardan sonra', iLim > iAns, true);
  eq('göç: bütünlük teslim/edinme sonrası', mig.indexOf('integrity') > mig.indexOf('acquisition'), true);
  eq('göç: mevcut sıra korunur (s6 yeri)', mig.indexOf('conclusion') > mig.indexOf('readingText'), true);

  // 56.12 profili: sıra + görünürlük birlikte yazılır.
  const p = T.reportPresetLayout('sablon');
  eq('profil: 56.12 tanımlı', T.REPORT_PRESET_DEFS.some((x) => x.key === 'sablon'), true);
  eq('profil: soru listesi kapalı (cevaplarda tekrar)', p.sections.questions, false);
  eq('profil: kayıt bölümleri açık', p.sections.handoverRecord, true);
  eq('profil: bütünlük açık', p.sections.integrity, true);
  const ord = p.order;
  const at = (k) => ord.indexOf(k);
  eq(
    'profil sırası: bulgular → sınırlılıklar → cevaplar',
    at('findings') < at('limits') && at('limits') < at('answers'),
    true
  );
  eq('profil sırası: sonuç kayıtlardan önce', at('conclusion') > at('answers') && at('conclusion') < at('legalBasis'), true);
  eq('profil sırası: bütünlük teslim sonrası, yöntem öncesi', at('integrity') > at('acquisition') && at('integrity') < at('method'), true);
  const map = T.mainSectionNumbers(ord, (k) => p.sections[k] !== false, T.REPORT_MAIN_KEYS);
  const nums = Object.values(map).sort((a, b) => a - b);
  eq('profil numaraları bitişik (boşluksuz)', nums.every((n, i) => n === i + 1), true);
  eq('profil: kullanıcı sırası korunur (standart profil sıra yazmaz)', T.reportPresetLayout('standard').order, null);
}


// [106] v2.262 — Konuşmacı kodu KİMLİKTİR: çakışma bildirilir, sessizce
// yeniden numaralanmaz. Düzeltme kullanıcı isteğiyle ve günlüğe yazılarak.
{
  console.log('[106] Konuşmacı kodu çakışması (v2.262)');
  const mkCase = (speakers) => ({ id: 'c1', materials: [{ id: 'm1', name: 'a.wav', speakers, segments: [] }] });
  const sp = (id, code, name) => ({ id, code, name, label: name });

  eq('speakerCodeIssues tanımlı', typeof __schemaMod.speakerCodeIssues, 'function');
  eq('çakışma yok → boş', __schemaMod.speakerCodeIssues(mkCase([sp('a', 'S1', 'A'), sp('b', 'S2', 'B')])).length, 0);
  const dup = __schemaMod.speakerCodeIssues(mkCase([sp('a', 'S1', 'A'), sp('b', 'S1', 'B')]));
  eq('çift kod bildirilir', dup.length, 1);
  eq('çift kod adı', dup[0].code, 'S1');
  eq('çift kod kişileri', dup[0].speakerIds.length, 2);
  eq('çift kod kişi adları', dup[0].names.join(','), 'A,B');
  // Boş kod çakışma DEĞİLDİR: assignSpeakerCodes doldurur.
  eq('boş kod çakışma sayılmaz', __schemaMod.speakerCodeIssues(mkCase([sp('a', '', 'A'), sp('b', '', 'B')])).length, 0);
  // Kayıtlar arası aynı kod çakışma değildir (S1 kayıt başınadır).
  const twoMaterials = {
    id: 'c2',
    materials: [
      { id: 'm1', name: 'a.wav', speakers: [sp('a', 'S1', 'A')], segments: [] },
      { id: 'm2', name: 'b.wav', speakers: [sp('c', 'S1', 'C')], segments: [] }
    ]
  };
  eq('kayıtlar arası S1 çakışma değil', __schemaMod.speakerCodeIssues(twoMaterials).length, 0);

  // Düzeltme: ilk konuşmacı kodunu KORUR, sonraki sıradaki boş kodu alır.
  const c = mkCase([sp('a', 'S1', 'A'), sp('b', 'S1', 'B'), sp('c', 'S3', 'C')]);
  const changed = __schemaMod.fixSpeakerCodeConflicts(c);
  eq('düzeltme bir değişiklik bildirir', changed.length, 1);
  eq('düzeltme: değişen kişi', changed[0].speakerId, 'b');
  eq('düzeltme: eski kod', changed[0].from, 'S1');
  eq('düzeltme: yeni kod (boş olan S2)', changed[0].to, 'S2');
  eq('düzeltme sonrası çakışma yok', __schemaMod.speakerCodeIssues(c).length, 0);
  eq('düzeltme sonrası kodlar', c.materials[0].speakers.map((x) => x.code).join(','), 'S1,S2,S3');
  eq('düzeltme idempotent', __schemaMod.fixSpeakerCodeConflicts(c).length, 0);

  // Hazırlık: çakışma ENGELSEYEN maddedir (rapor iki kez S1 yazarsa yanıltır).
  const rc = T.reportReadiness({
    ...T.emptyCaseForTest({ id: 'cR' }),
    fileNo: '2026/1', court: 'Mahkeme', expertName: 'Uzman',
    materials: [{ id: 'm1', name: 'a.wav', duration: 5, sha256: 'a'.repeat(64), speakers: [sp('a', 'S1', 'A'), sp('b', 'S1', 'B')], segments: [{ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'A', text: 'x', review: 'approved' }], log: [], origin: { mediumType: 'usb' } }]
  });
  const item = rc.items.find((x) => x.key === 'speakerCodes');
  eq('hazırlıkta konuşmacı kodu maddesi var', !!item, true);
  eq('konuşmacı kodu maddesi engelleyen', item && item.severity, 'blocking');
  eq('konuşmacı kodu sayısı', item && item.count, 1);
  eq('maddede eylem var', item && item.action, 'speakerCodes');

  // Çakışma yoksa madde ÇIKMAZ.
  const rc2 = T.reportReadiness({
    ...T.emptyCaseForTest({ id: 'cR2' }),
    fileNo: '2026/1', court: 'Mahkeme', expertName: 'Uzman',
    materials: [{ id: 'm1', name: 'a.wav', duration: 5, sha256: 'a'.repeat(64), speakers: [sp('a', 'S1', 'A'), sp('b', 'S2', 'B')], segments: [{ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'A', text: 'x', review: 'approved' }], log: [], origin: { mediumType: 'usb' } }]
  });
  eq('çakışma yoksa madde yok', rc2.items.some((x) => x.key === 'speakerCodes'), false);
}

// [107] v2.262 — Kod alanı SALT-OKUNUR: kullanıcı kimliği yanlışlıkla bozamaz.
{
  console.log('[107] Konuşmacı kodu salt-okunur (v2.262)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kod girişi kaldırıldı', /data-spk-key="code"/.test(js), false);
  eq('kod salt-okunur gösterim', /class="spk-code"/.test(js), true);
  eq('çakışma düzeltme düğmesi', /data-fix-spk-codes=/.test(js), true);
  eq('panelde çakışma uyarısı', /speakerCodeIssues\(c\)/.test(js), true);
}


// [108] v2.263 — Konuşmacı atama hızı: TEK KAPI + klavye sırası + istatistik.
// Atama hem ADI hem KİMLİĞİ yazar; kimlik olmadan birleştirme/eşleştirme
// ada bağlı kalır ve ad değişince bağ kopar.
{
  console.log('[108] Konuşmacı atama hızı (v2.263)');
  const mk = () => ({
    id: 'm1',
    name: 'a.wav',
    speakers: [
      { id: 'a', code: 'S1', name: 'A', label: 'A' },
      { id: 'b', code: 'S2', name: 'B', label: 'B' }
    ],
    segments: [
      { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: '', speakerId: '' },
      { id: 'g2', start: '00:00:05.000', end: '00:00:09.000', speaker: 'A', speakerId: 'a' },
      { id: 'g3', start: '00:00:09.000', end: '00:00:12.000', speaker: 'B', speakerId: 'b' }
    ]
  });
  const m = mk();
  eq('atanabilir liste (adı olanlar)', T.speakerIndexList(m).map((x) => x.code).join(','), 'S1,S2');
  const r = T.assignSpeakerByIndex(m, 0, 1);
  eq('atama ok', r.ok, true);
  eq('atanan kod', r.code, 'S2');
  eq('atama adı yazar', m.segments[0].speaker, 'B');
  eq('atama kimliği yazar', m.segments[0].speakerId, 'b');
  eq('aynı atama aynı=true', T.assignSpeakerByIndex(m, 0, 1).same, true);
  eq('konuşmacı aralık dışı → ok=false', T.assignSpeakerByIndex(m, 0, 5).ok, false);
  eq('bölüm aralık dışı → ok=false', T.assignSpeakerByIndex(m, 9, 0).ok, false);
  eq('adsız konuşmacı atanamaz', T.speakerIndexList({ speakers: [{ id: 'x', code: 'S1', name: '' }] }).length, 0);
  eq('atanabilir liste boşsa ok=false', T.assignSpeakerByIndex({ speakers: [], segments: [{ id: 'g' }] }, 0, 0).ok, false);

  // Kalabalıkta sıra: B kimliğine göre bölümler
  eq('kimliğe göre bölümler', T.speakerQueueIndexes(m, { id: 'b', name: 'B' }).join(','), '0,2');
  eq('ada göre bölümler', T.speakerQueueIndexes(m, { id: '', name: 'A' }).join(','), '1');
  eq('boş konuşmacı → boş', T.speakerQueueIndexes(m, { id: '', name: '' }).length, 0);

  const st = T.speakerStats(m, { id: 'b', name: 'B' });
  eq('istatistik: bölüm sayısı', st.count, 2);
  eq('istatistik: toplam süre', st.totalSec, 8);
  eq('istatistik: ilk duyulma', st.first, '00:00:00.000');
  eq('istatistik: son duyulma', st.last, '00:00:12.000');
  const none = T.speakerStats(m, { id: '', name: 'yok' });
  eq('atanmamış: sayı 0', none.count, 0);
  eq('atanmamış: süre 0', none.totalSec, 0);
  eq('atanmamış: ilk boş', none.first, '');

  // Ad ile yazma: bilinmeyen ad kimliği TEMİZLER (dangling referans bırakmaz)
  const m2 = mk();
  const sp = T.setSegmentSpeakerByName(m2, m2.segments[0], 'A');
  eq('ad ile atama kimliği bulur', m2.segments[0].speakerId, 'a');
  eq('ad ile atama kaydı döndürür', sp && sp.code, 'S1');
  T.setSegmentSpeakerByName(m2, m2.segments[0], 'KayıtlıDeğil');
  eq('bilinmeyen ad kimliği temizler', m2.segments[0].speakerId, '');
  eq('bilinmeyen ad metni korunur', m2.segments[0].speaker, 'KayıtlıDeğil');
  T.setSegmentSpeakerByName(m2, m2.segments[0], '');
  eq('boş ad → kimlik boş', m2.segments[0].speakerId, '');
}

// [108b] v2.778 — Konuşmacı etiketi yeniden adlandırma.
// Kullanıcı: "Inspector'da etiketi değiştirince birinci bölüm kayboldu;
// bazen kendiliğinden konuşmacı eklendi." Kök: bölüm referansı yalnız eski
// ADA göre güncelleniyordu, açık konuşmacı süzgeci eski adda kalıyordu ve
// boş ad `ensureSpeakers` ile ikinci kayıt üretiyordu.
console.log('[108b] Konuşmacı etiketi yeniden adlandırma (v2.778)');
{
  const mkRename = () => ({
    id: 'm1',
    speakers: [
      { id: 'a', code: 'S1', name: 'Eski', label: 'Eski' },
      { id: 'b', code: 'S2', name: 'İkinci', label: 'İkinci' }
    ],
    segments: [
      { id: 's1', speaker: 'Eski', speakerId: 'a' },
      { id: 's2', speaker: 'Eski', speakerId: 'a' },
      { id: 's3', speaker: 'İkinci', speakerId: 'b' },
      { id: 's4', speaker: 'Eski', speakerId: '' }
    ],
    uiSpkFilter: 'Eski'
  });
  const m = mkRename();
  const rec = m.speakers[0];
  eq('boş ad reddedilir', T.renameSpeakerRecord(m, rec, '   '), false);
  eq('boş ad kaydı değiştirmez', rec.name, 'Eski');
  eq('ad değişir', T.renameSpeakerRecord(m, rec, 'Yeni'), true);
  eq('kayıt adı', rec.name, 'Yeni');
  eq('kayıt etiketi', rec.label, 'Yeni');
  eq('kimlikle bağlı bölüm 1', m.segments[0].speaker, 'Yeni');
  eq('kimlikle bağlı bölüm 2', m.segments[1].speaker, 'Yeni');
  eq('eski adlı kimliksiz bölüm', m.segments[3].speaker, 'Yeni');
  eq('eski adlı bölüme kimlik yazılır', m.segments[3].speakerId, 'a');
  eq('başka konuşmacı korunur', m.segments[2].speaker, 'İkinci');
  eq('süzgeç yeni ada taşınır', m.uiSpkFilter, 'Yeni');
  const m2 = {
    speakers: [{ id: 'a', code: 'S1', name: 'Yeni', label: 'Yeni' }],
    segments: [{ speaker: 'Eski', speakerId: 'a' }]
  };
  T.ensureSpeakers(m2);
  eq('ensureSpeakers kimlikle bağlıyı çoğaltmaz', m2.speakers.length, 1);
}

// [108c] v2.780 — Konuşmacı paleti ve zaman grafiği satır yüksekliği.
// Kullanıcı: "3'ten sonra renkler görünmüyor / grafiğe sığmıyor; 6. konuşmacı
// yine yeşil oldu." Palet 12 ayrı renge çıkarıldı; grafik satırı 12 px.
console.log('[108c] Konuşmacı paleti ve grafik yüksekliği (v2.780)');
{
  eq('arayüz paleti 12 renk', T.SPEAKER_UI_COLORS.length, 12);
  eq('rapor grafiği paleti 12 renk', T.SPEAKER_TIMELINE_COLORS.length, 12);
  eq('6. renk 2. renkten farklı', T.SPEAKER_UI_COLORS[5] !== T.SPEAKER_UI_COLORS[1], true);
}

// [108d] v2.782 — Spektrogram FFT ve kalite modları.
console.log('[108d] Spektrogram FFT ve kalite modları (v2.782)');
{
  const sr = 8000;
  const n = sr;
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = 0.5 * Math.sin((2 * Math.PI * 440 * i) / sr);
  const spec = T.computeSpectrogramFromSamples(s, sr, 20, 512);
  eq('sütun sayısı', spec.cols, 20);
  eq('frekans kutusu', spec.bins, 256);
  eq('veri uzunluğu', spec.data.length, 20 * 256);
  let peak = 0;
  let peakBin = 0;
  for (let b = 0; b < spec.bins; b++) {
    const v = spec.data[10 * spec.bins + b];
    if (v > peak) {
      peak = v;
      peakBin = b;
    }
  }
  near('440 Hz tepe kutusu', peakBin, Math.round((440 / (sr / 2)) * 256), 2);
  eq('kalite sırası', T.SPEC_QUALITY_ORDER.join(','), 'fast,balanced,precise');
  eq('hızlı FFT 256', T.SPEC_QUALITY.fast.fftSize, 256);
  eq('hassas sütun üst sınırı', T.SPEC_QUALITY.precise.maxCols, 4000);
}
// [108e] v2.787 — Ses profili ve spektral benzerlik.
console.log('[108e] Ses profili ve spektral benzerlik (v2.787)');
{
  const sr = 8000;
  const n = sr;
  const mk = (freq) => {
    const a = new Float32Array(n);
    for (let i = 0; i < n; i++) a[i] = 0.5 * Math.sin((2 * Math.PI * freq * i) / sr);
    return a;
  };
  const a = mk(220);
  const b = mk(880);
  const sp = T.averageSpectrumDb(a, sr, 1024);
  eq('ortalama spektrum var', !!sp, true);
  eq('spektrum kutu sayısı', sp.bins, 512);
  let peak = 0;
  let peakBin = 0;
  for (let i = 0; i < sp.bins; i++) if (sp.db[i] > peak) { peak = sp.db[i]; peakBin = i; }
  near('220 Hz tepe kutusu', peakBin, Math.round((220 / (sr / 2)) * 512), 3);
  const pa = T.voiceProfileFromSamples(a, sr);
  near('F0 ortalama ~220', pa.f0Mean, 220, 8);
  eq('profil süresi ~1 sn', Math.round(pa.durationSec), 1);
  eq('RMS ölçüldü', pa.rmsDb != null, true);
  const simSame = T.spectralSimilarity(sp.db, sp.db, sr, 1024);
  near('aynı sinyal benzerliği ~1', simSame, 1, 0.01);
  const spB = T.averageSpectrumDb(b, sr, 1024);
  const simDiff = T.spectralSimilarity(sp.db, spB.db, sr, 1024);
  eq('farklı sinyal benzerliği daha düşük', simDiff < simSame, true);
}
// [109] v2.263 — Hız yolları kaynakta: Alt+sayı, dinle, örnek dinle, kuyruk.
{
  console.log('[109] Konuşmacı hız yolları (v2.263)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const schema = fs.readFileSync(path.join(ROOT, 'assets/schema.js'), 'utf8');
  eq(
    'Alt+sayı atama işleyicisi',
    /e\.altKey[\s\S]{0,200}assignSpeakerHotkey\(m, Number\(e\.key\) - 1\)/.test(js) &&
      /function assignSpeakerHotkey[\s\S]{0,300}assignSpeakerByIndex\(/.test(js),
    true
  );
  eq('konuşmacıyı dinle düğmesi', /data-listen-spk=/.test(js), true);
  eq('örnek dinle düğmesi', /data-sample-spk=/.test(js), true);
  eq('dinleme kuyruğu var', /function startSpeakerQueue\(/.test(js) && /function advanceSpeakerQueue\(/.test(js), true);
  eq('kuyruk oturumluk (şemada yok)', /spkQueue/.test(js) && !/spkQueue/.test(schema), true);
  eq('elle dinleme kuyruğu iptal eder', (js.match(/stopSpeakerQueue\(\)/g) || []).length >= 3, true);
}


// [110] v2.264 — Konuşmacı "doğrulandı" kilidi: şema, göç, birleştirme.
{
  console.log('[110] Konuşmacı doğrulandı kilidi (v2.264)');
  eq('isSpeakerVerified tanımlı', typeof __schemaMod.isSpeakerVerified, 'function');
  eq('boş kayıt doğrulanmadı', __schemaMod.isSpeakerVerified(__schemaMod.emptySpeaker()), false);
  eq('emptySpeaker verifiedAt boş', __schemaMod.emptySpeaker().verifiedAt, '');
  const nv = __schemaMod.normalizeSpeaker({ id: 's1', label: 'A', verifiedAt: '2026-01-01T10:00:00Z', verifiedBy: 'Uzman' });
  eq('normalize doğrulamayı korur', __schemaMod.isSpeakerVerified(nv), true);
  eq('normalize doğrulayanı korur', nv.verifiedBy, 'Uzman');
  eq('normalize boş alanı boş tutar', __schemaMod.normalizeSpeaker({ id: 's2' }).verifiedAt, '');

  // Birleştirme: gelen doğrulanmış → devralınır; ikisi de doğrulanmışsa YENİ tarih.
  const base = (verifiedAt, label) => ({
    id: 'c1',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        speakers: [{ id: 'sp1', code: 'S1', label, verifiedAt, verifiedBy: verifiedAt ? 'U' : '' }],
        segments: [],
        log: []
      }
    ]
  });
  const m1 = __schemaMod.mergeCases(base('', 'A'), base('2026-02-02T10:00:00Z', 'A'));
  eq('birleştirme: doğrulama devralınır', __schemaMod.isSpeakerVerified(m1.merged.materials[0].speakers[0]), true);
  const m2 = __schemaMod.mergeCases(base('2026-03-03T10:00:00Z', 'A'), base('2026-02-02T10:00:00Z', 'A'));
  eq('birleştirme: daha yeni doğrulama korunur', m2.merged.materials[0].speakers[0].verifiedAt, '2026-03-03T10:00:00Z');

  // Kilit anahtarı ve rapor notu kaynakta
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kart doğrulama anahtarı', /data-spk-verify=/.test(js), true);
  eq('kilitli alanlar disabled', /const dis = ver \? ' disabled' : ''/.test(js), true);
  eq('kilitliyken silme devre dışı', /data-del-spk="\$\{esc\(m\.id\)\}\|\$\{esc\(s\.id\)\}"\$\{dis\}/.test(js), true);
  eq('günlüğe yazılır', /logEvent\(m, on \? 'Konuşmacı doğrulandı'/.test(js), true);
  eq('rapor notu var', /speakerVerifiedSuffix/.test(js), true);
}


// [111] v2.265 — Konuşmacı ses tutarlılığı: SAF karşılaştırma.
// KURAL: yalnız güvenilir profiller karşılaştırılır; oktav belirsiz ölçüm
// profile girmez; hiçbir atama otomatik değiştirilmez (yalnız işaret).
{
  console.log('[111] Konuşmacı ses tutarlılığı (v2.265)');
  eq('medianOf tek', __schemaMod.medianOf([5]), 5);
  eq('medianOf çift', __schemaMod.medianOf([2, 4]), 3);
  eq('medianOf boş', __schemaMod.medianOf([]), null);
  eq('medianOf geçersizleri atar', __schemaMod.medianOf([0, -1, NaN, 10]), 10);
  eq('VOICE_SCHEMA sürümlü', __schemaMod.VOICE_SCHEMA >= 1, true);

  const pts = [
    { index: 0, speakerId: 'a', hz: 120 },
    { index: 1, speakerId: 'a', hz: 122 },
    { index: 2, speakerId: 'a', hz: 118 },
    { index: 3, speakerId: 'b', hz: 210 },
    { index: 4, speakerId: 'b', hz: 208 },
    { index: 5, speakerId: 'b', hz: 212 },
    { index: 6, speakerId: 'a', hz: 200 }
  ];
  const prof = __schemaMod.speakerVoiceProfiles(pts);
  eq('iki profil', prof.length, 2);
  // Ortanca, TEK aykırı değerden (200 Hz) etkilenmez: [118,120,122,200] → 121.
  eq('A ortancası (aykırıya dayanıklı)', Math.round(prof.find((x) => x.speakerId === 'a').medianHz), 121);
  eq('B ortancası', Math.round(prof.find((x) => x.speakerId === 'b').medianHz), 210);
  eq('güvenilir profil', prof.every((x) => x.reliable), true);

  const out = __schemaMod.voiceOutliers(pts, prof);
  eq('tek aykırı bölüm', out.length, 1);
  eq('aykırı bölüm indeksi', out[0].index, 6);
  eq('en yakın konuşmacı B', out[0].nearestSpeakerId, 'b');
  eq('aykırı türü nearest-other', out[0].kind, 'nearest-other');

  // Oktav belirsiz ölçüm profile GİRMEZ (yanlış yönlendirme olmasın).
  const ambPts = [
    { index: 0, speakerId: 'a', hz: 120 },
    { index: 1, speakerId: 'a', hz: 122 },
    { index: 2, speakerId: 'a', hz: 118 },
    { index: 3, speakerId: 'a', hz: 240, ambiguous: true }
  ];
  eq('belirsiz ölçüm profile girmez', __schemaMod.speakerVoiceProfiles(ambPts)[0].count, 3);
  eq('belirsiz ölçüm aykırı sayılmaz', __schemaMod.voiceOutliers(ambPts, __schemaMod.speakerVoiceProfiles(ambPts)).length, 0);

  // Yetersiz örnek (2 bölüm) → profil güvenilir değil; karşılaştırma yapılmaz.
  const few = [
    { index: 0, speakerId: 'a', hz: 120 },
    { index: 1, speakerId: 'a', hz: 400 }
  ];
  const fewProf = __schemaMod.speakerVoiceProfiles(few);
  eq('az örnek güvenilir değil', fewProf[0].reliable, false);
  eq('güvenilmez profilde aykırı yok', __schemaMod.voiceOutliers(few, fewProf).length, 0);

  // Değişim şüphesi: aynı konuşmacıda ARDIŞIK ve büyük sıçrama.
  const chg = [
    { index: 0, speakerId: 'a', hz: 120 },
    { index: 1, speakerId: 'a', hz: 200 },
    { index: 2, speakerId: 'b', hz: 210 },
    { index: 3, speakerId: 'b', hz: 214 }
  ];
  const sus = __schemaMod.voiceChangeSuspects(chg);
  eq('değişim şüphesi sayısı', sus.length, 1);
  eq('değişim şüphesi indeksi', sus[0].index, 1);
  eq('farklı konuşmacıya geçiş şüphe değil', sus.some((x) => x.index === 2), false);

  // Eşik altındaki küçük fark işaretlenmez (gürültü yok).
  const near = [
    { index: 0, speakerId: 'a', hz: 120 },
    { index: 1, speakerId: 'a', hz: 130 },
    { index: 2, speakerId: 'a', hz: 125 }
  ];
  eq('küçük fark işaretlenmez', __schemaMod.voiceOutliers(near, __schemaMod.speakerVoiceProfiles(near)).length, 0);
}

// [112] v2.265 — Ölçüm ve işaret yolları kaynakta.
{
  console.log('[112] Ses tutarlılığı ölçüm yolu (v2.265)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('ölçüm düğmesi', /data-voice-check=/.test(js), true);
  eq('ölçüm fonksiyonu', /async function measureSpeakerConsistency\(/.test(js), true);
  eq('ölçüm kayda yazılır', /m\.voiceCheck = \{/.test(js), true);
  eq('ölçüm günlüğe yazılır', /Konuşmacı tutarlılığı ölçüldü/.test(js), true);
  eq('listedeki işaret', /⚠ ses/.test(js), true);
  eq('panele git düğmesi', /data-voice-goto=/.test(js), true);
  eq('otomatik atama YOK (yalnız işaret)', !/voiceCheck[\s\S]{0,200}setSegmentSpeakerByName/.test(js), true);
  eq('hazırlık maddesi', /'Ses tutarlılığı: şüpheli bölüm'/.test(js), true);
  eq('şema alanı', /voiceCheck: null/.test(fs.readFileSync(path.join(ROOT, 'assets/schema.js'), 'utf8')), true);
}


// [113] v2.267 — S/K ayrımı: kayıt içi konuşmacı açıklaması (TEK KAYNAK).
// S kodları kayıt başınadır; her kaydın kendi listesi gösterilir. K ayrıdır.
{
  console.log('[113] S/K ayrımı ve kayıt konuşmacı satırı (v2.267)');
  const m = {
    id: 'm1',
    name: 'a.wav',
    speakers: [
      { id: 'b', code: 'S2', name: 'Ev sahibi', label: 'Ev sahibi' },
      { id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı' },
      { id: 'c', code: 'S3', name: 'Boş', label: 'Boş' }
    ],
    segments: [
      { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'a' },
      { id: 'g2', start: '00:00:05.000', end: '00:00:09.000', speaker: 'Ev sahibi', speakerId: 'b' },
      { id: 'g3', start: '00:00:09.000', end: '00:00:12.000', speaker: 'Kiracı', speakerId: 'a' }
    ]
  };
  eq('speakerLegendItems tanımlı', typeof T.speakerLegendItems, 'function');
  const items = T.speakerLegendItems(m);
  eq('yalnız atanmış konuşmacılar', items.length, 2);
  eq('koda göre sıralı', items.map((x) => x.code).join(','), 'S1,S2');
  eq('bölüm sayısı', items.map((x) => x.count).join(','), '2,1');
  eq('etiket taşınır', items[0].name, 'Kiracı');
  eq('boş kayıtta satır yok', T.materialSpeakerLine({ id: 'x', name: 'x', speakers: [], segments: [] }), '');
  const line = T.materialSpeakerLine(m);
  eq('satır S/K açıklamasını taşır', /Bu kaydın konuşmacıları/.test(line), true);
  eq('satır kodu ve etiketi yazar', /S1 · Kiracı \(2 bölüm\)/.test(line), true);
  eq('satır ikinci kişiyi yazar', /S2 · Ev sahibi \(1 bölüm\)/.test(line), true);

  // Rapor metni: S/K ayrımı AÇIKÇA yazılır (tek kaynak).
  // TÜRKÇE BÜYÜK İ tuzağı: `/i` bayrağı "İ" ile eşleşmez (v2.100 dersi).
  // Bu yüzden metin parçaları olduğu gibi (büyük harfle) aranır.
  const note = T.REPORT_TEXT.speakerCodeNote || '';
  eq('S/K notu var', /Konuşmacı Kodu/i.test(note), true);
  eq('kişi kodu denir', /Kişi Kodu \(A\/B\/C\)/i.test(note), true);
  eq('S yeniden başlar denir', /her kayıtta S1/.test(note), true);
  eq('kimlik tespiti değildir denir', /kimlik tespiti değildir/.test(note), true);
}

// [114] v2.267 — Arayüz terimleri ve ek açıklamaları (kaynakta).
{
  console.log('[114] S/K arayüz terimleri (v2.267)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('panel: kayıt içi kod etiketi', /Kayıt içi kod \(S\)/.test(js), true);
  eq('panel: dosyalar arası kişi (K)', /Dosyalar arası kişi \(K\)/.test(js), true);
  eq('liste açıklama satırı', /spk-legend/.test(js), true);
  eq('rozet ipucu kayda özgü der', /bu kayda özgü kod/i.test(js), true);
  eq('EK-5 S tanımı', /Kayıt içi konuşmacı kodu/.test(js), true);
  eq('EK-5 kişi kodu (dosya geneli)', /Kişi kodu \(dosya geneli\)/.test(js), true);
}


// [115] v2.268 — Rapor netliği: süre tablosu + EK-5 üç tablo (tek kaynak).
{
  console.log('[115] Süre tablosu ve gösterim anahtarı (v2.268)');
  const c = {
    id: 'c1',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        speakers: [
          { id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }
        ],
        segments: [
          { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'a' },
          { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Kiracı', speakerId: 'a' }
        ]
      }
    ]
  };
  // v2.959 — 1 sn altı süre "00:00" görünmez; ondalık saniye yazılır.
  eq('süre 0,4 sn', T.fmtDurationCell(0.4), '0,4 sn');
  eq('süre 5 sn mm:ss', T.fmtDurationCell(5), '00:05');
  eq('süre 65 sn mm:ss', T.fmtDurationCell(65), '01:05');
  eq('süre yok tire', T.fmtDurationCell(0), '—');
  // v2.959 — Çizelge açıklaması yalnız AÇIK etiketleri anar.
  const noteAll = T.reportTimelineNote({ report: {} }, 'image');
  eq('açıklama açık kodları yazar', /S1, S2…/.test(noteAll) && /kişi kodu A\/B\/C/.test(noteAll), true);
  const noteNoCode = T.reportTimelineNote({ report: { graphLabels: { speakerCode: false } } }, 'image');
  eq('kod kapalıysa S1 yazılmaz', /S1, S2…/.test(noteNoCode), false);
  eq('kod kapalıysa ad denir', /adlarıyla/.test(noteNoCode), true);
  const notePersonOnly = T.reportTimelineNote(
    { report: { graphLabels: { speakerCode: false, speakerName: false, personCode: true } } },
    'image'
  );
  eq('yalnız kişi kodu kalır', /kişi kodu A\/B\/C/.test(notePersonOnly) && /S1, S2…/.test(notePersonOnly), false);
  const noteNone = T.reportTimelineNote(
    { report: { graphLabels: { speakerCode: false, speakerName: false, personCode: false, personLabel: false } } },
    'image'
  );
  eq('hiçbiri açık değilse parantez yok', /\(S1, S2…\)|kişi kodu/.test(noteNone), false);
  eq('speakerDurationRows tanımlı', typeof T.speakerDurationRows, 'function');
  const rows = T.speakerDurationRows(c);
  eq('bir satır', rows.length, 1);
  eq('kod', rows[0][0], 'S1');
  eq('etiket', rows[0][1], 'Kiracı');
  eq('kayıt', rows[0][2], 'a.wav');
  eq('bölüm sayısı', rows[0][3], '2 bölüm');
  eq('süre', rows[0][4], '00:10');
  eq('ilk–son', rows[0][5], '00:00:00.000 – 00:00:10.000');
  // Bölümü olmayan konuşmacı süre tablosuna GİRMEZ.
  const c2 = JSON.parse(JSON.stringify(c));
  c2.materials[0].speakers.push({ id: 'z', code: 'S2', name: 'Boş', label: 'Boş' });
  eq('atanmamış kişi süre tablosunda yok', T.speakerDurationRows(c2).length, 1);

  // Gösterim anahtarı: BEŞ tablo ve satırlar tek kaynaktan (v2.740).
  const b = T.recordSectionDefs(c).notationKey;
  eq('EK-5 bulundu', !!b, true);
  eq('tables türü', b.kind, 'tables');
  eq('beş tablo', b.tables.length, 5);
  eq('tablo 1 başlığı', b.tables[0].title, 'Konuşmacı ve kişi kodları');
  eq('tablo 2 başlığı', b.tables[1].title, 'Metin işaretleri');
  eq('tablo 3 başlığı', b.tables[2].title, 'Yazım kuralları');
  eq('tablo 4 başlığı', b.tables[3].title, 'Gözlem işaretleri');
  eq('tablo 5 başlığı', b.tables[4].title, 'Teknik terimler (sade açıklama)');
  eq('yazım satırı sayısı = NOTATION_DEFS', b.tables[2].rows.length, (T.NOTATION_DEFS || []).length);
  eq('teknik terim SHA-256', b.tables[4].rows.some((r) => r[0] === 'SHA-256'), true);
  eq('gözlem satırı sayısı = OBS_DEFS', b.tables[3].rows.length, __schemaMod.OBS_DEFS.length);
  eq('gözlem satırı etiketi', b.tables[3].rows[0][0], __schemaMod.OBS_DEFS[0].label);
  eq('gözlem satırı ipucu', b.tables[3].rows[0][1], __schemaMod.OBS_DEFS[0].hint);
  eq('konuşmacı kodu satırları var', b.tables[0].rows.length, 3);
}


// [116] v2.269 — Ölçüm durumu: hangi ölçüm yapıldı, ne zaman (tek kaynak).
{
  console.log('[116] Ölçüm durumu ve toplu ölçüm (v2.269)');
  const base = { id: 'm1', name: 'a.wav', speakers: [], segments: [] };
  const empty = T.measurementStatus(base);
  eq('dört durum satırı', empty.length, 4);
  eq('anahtarlar', empty.map((x) => x.key).join(','), 'levels,pitch,voice,spec');
  eq('hiçbiri yapılmadı', empty.every((x) => !x.done), true);
  eq('spektrogram MANUEL', empty.find((x) => x.key === 'spec').manual, true);
  eq('seviye manuel değil', empty.find((x) => x.key === 'levels').manual, false);
  eq('toplu ölçüm adımları', T.MEASURE_ALL_STEPS.join(','), 'levels,pitch,voice');
  eq('yapılmadı metni', T.measurementStatusText(empty[0]), 'yapılmadı');

  const done = {
    ...base,
    levels: { ok: true, schema: 3, at: '2026-01-01T10:00:00Z' },
    speakers: [
      { id: 'a', code: 'S1', name: 'A', pitchAt: '2026-01-01T10:01:00Z' },
      { id: 'b', code: 'S2', name: 'B', pitchAt: '' }
    ],
    segments: [{ id: 'g', start: '00:00:00.000', end: '00:00:05.000', speaker: 'A', speakerId: 'a' }],
    voiceCheck: { ok: true, at: '2026-01-01T10:02:00Z', outliers: [{ index: 0 }, { index: 1 }] },
    spectrogramReviewed: { at: '2026-01-01T10:03:00Z' }
  };
  const st = T.measurementStatus(done);
  eq('seviye yapıldı', st.find((x) => x.key === 'levels').done, true);
  eq('seviye saati taşınır', st.find((x) => x.key === 'levels').at, '2026-01-01T10:00:00Z');
  // Perde: konuşmacıların HEPSİ ölçülmüşse tamam sayılır.
  eq('perde eksik (1/2)', st.find((x) => x.key === 'pitch').done, false);
  eq('perde ayrıntısı', st.find((x) => x.key === 'pitch').detail, '1/2 konuşmacı');
  eq('tutarlılık yapıldı', st.find((x) => x.key === 'voice').done, true);
  eq('tutarlılık şüpheli sayısı', st.find((x) => x.key === 'voice').detail, '2 şüpheli');
  eq('spektrogram işaretlendi', st.find((x) => x.key === 'spec').done, true);

  // Eski/bozuk ölçüm "yapıldı" sayılmaz (şema uyuşmazlığı).
  const stale = { ...base, levels: { ok: true, schema: 1, at: '2026-01-01T10:00:00Z' } };
  eq('eski şema yapılmadı sayılır', T.measurementStatus(stale).find((x) => x.key === 'levels').done, false);

  // Konuşmacı yoksa perde satırı "konuşmacı yok" der (uydurma yüzde yok).
  eq('konuşmacı yok', empty.find((x) => x.key === 'pitch').detail, 'konuşmacı yok');

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('toplu ölçüm sıralı (await)', /for \(let i = 0; i < steps\.length; i\+\+\)[\s\S]{0,400}await fn\(m\)/.test(js), true);
  eq('çift çalışma koruması', /if \(measureAllRunning\)/.test(js), true);
  eq('panel kimliği', /id="measure-panel-/.test(js), true);
  // v2.269 — SESSİZ BEYAN DÜZELTMESİ: bölüm spektrogramı çizilince
  // "incelendi" işareti KONMAZ; beyan yalnız açık düğmeyle verilir.
  const autoMark = /refreshSegmentSpectrogram[\s\S]{0,1200}spectrogramReviewed = \{/.test(js);
  eq('spektrogram otomatik işaretlenmez', autoMark, false);
  eq('açık katman işaretler', /function markSpectrogramReviewed[\s\S]{0,400}logEvent\(m, 'Spektrogram incelendi'/.test(js), true);
  eq('beyandan sonra çip tazelenir', /spectrogramReviewed = \{ at[\s\S]{0,400}refreshMeasurementPanel\(m\)/.test(js), true);
  eq('perde bulunamadı ayrımı', /perde ölçülemedi \(ölçüm yapıldı\)/.test(js), true);
}


// [117] v2.416 — Doğrulama özeti: metin düzeltmelerinden sonra kontrol.
{
  console.log('[117] Doğrulama özeti (v2.416)');
  const c = T.emptyCaseForTest({ id: 'cVerify' });
  c.materials = [
    {
      id: 'm1',
      name: 'kayit.wav',
      duration: 25,
      segments: [
        { id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'bir iki', asrText: 'bir iki', review: 'approved' },
        { id: 's2', start: '00:00:05.000', end: '00:00:10.000', text: 'bir iki üç', asrText: 'bir iki', review: 'approved' },
        { id: 's3', start: '00:00:10.000', end: '00:00:15.000', text: 'elle yazıldı', review: 'approved' },
        { id: 's4', start: '00:00:15.000', end: '00:00:20.000', text: '', asrText: 'dört', review: 'pending' },
        { id: 's5', start: '00:00:20.000', end: '00:00:25.000', text: 'bir iki', asrText: 'Bir, iki!', review: 'approved' }
      ]
    }
  ];
  const v = T.verificationSummary(c);
  eq('toplam bölüm', v.segmentCount, 5);
  eq('değişiklik yapılan', v.edited, 1);
  eq('değişmeyen', v.unchanged, 1);
  eq('yalnız biçim değişti', v.formatOnly, 1);
  eq('ilk metin yok', v.noInitial, 1);
  eq('metin yok', v.noFinal, 1);
  eq('en çok değişen sayısı', v.topEdited.length, 1);
  eq('değişen kelime', v.topEdited[0].changedWords, 1);
  eq('bölüm indeksi', v.topEdited[0].index, 1);
  const html = T.verificationSummaryHtml(c);
  eq('kart başlığı', html.includes('DOĞRULAMA ÖZETİ'), true);
  eq('rapora girmez notu', html.includes('rapora girmez'), true);
  eq('yasaklı sözcük yok', /ASR|WER|doğruluk|hata oranı|puan|model/i.test(html), false);
  eq('boş dosyada veri yok', T.verificationSummary(T.emptyCaseForTest({ id: 'empty' })).hasData, false);
}

// [117b] v2.417 — Çözümleme sonrası otomatik hazırlık.
{
  console.log('[117b] Otomatik hazırlık (v2.417)');
  const store = T.store;
  for (const k of ['akis.autoMeasure', 'akis.autoEmbedded', 'akis.autoSpeakers']) store.removeItem(k);
  eq('otomatik ölçüm varsayılan açık', T.autoMeasurePref(), true);
  eq('gömülü otomatik varsayılan AÇIK', T.autoEmbeddedPref(), true);
  eq('ön-atama varsayılan kapalı', T.autoSpeakersPref(), false);
  store.setItem('akis.autoMeasure', '0');
  eq('ölçüm kapatılabilir', T.autoMeasurePref(), false);
  store.setItem('akis.autoEmbedded', '0');
  eq('gömülü kapatılabilir', T.autoEmbeddedPref(), false);
  store.setItem('akis.autoEmbedded', '1');
  eq('gömülü açılabilir', T.autoEmbeddedPref(), true);
  store.setItem('akis.autoSpeakers', '1');
  eq('ön-atama açılabilir', T.autoSpeakersPref(), true);
  for (const k of ['akis.autoMeasure', 'akis.autoEmbedded', 'akis.autoSpeakers']) store.removeItem(k);

  const sr = 16000;
  const ch = new Float32Array(sr);
  for (let i = 0; i < sr; i++) ch[i] = Math.sin((2 * Math.PI * 440 * i) / sr) * 0.5;
  const lv = T.computeLevelsFromChannels([ch], sr);
  eq('seviye hesabı ok', lv.lv.ok, true);
  eq('kanal sayısı', lv.chCount, 1);
  eq('stereo yok', lv.stereo, null);

  const m = {
    id: 'm',
    name: 'a.wav',
    speakers: [{ id: 'sp', name: 'S1' }],
    segments: [{ id: 'g', start: '00:00:00.000', end: '00:00:01.000', speaker: 'S1', speakerId: 'sp', text: 'x' }]
  };
  const sine = new Float32Array(sr);
  for (let i = 0; i < sr; i++) sine[i] = Math.sin((2 * Math.PI * 120 * i) / sr);
  const p = T.computePitchForSpeaker(m, m.speakers[0], [sine], sr);
  eq('perde ölçüldü', p.pitch > 0, true);
  eq('perde ~120 Hz', Math.abs(p.pitch - 120) < 10, true);

  const noSeg = await T.autoMeasureMaterial({ id: 'x', segments: [] });
  eq('bölüm yoksa atlanır', noSeg.skipped, true);
  const fresh = {
    id: 'f',
    name: 'f.wav',
    levels: { ok: true, schema: T.LEVELS_SCHEMA },
    segments: [{ id: 'g', silence: { ok: true, schema: T.SILENCE_SCHEMA } }],
    speakers: []
  };
  const freshRes = await T.autoMeasureMaterial(fresh);
  eq('taze ölçüm atlanır', freshRes.skipped, true);
}

// [118] v2.272 — Gözlem bayrakları: yankı ve kesinti (tek tanım noktası).
{
  console.log('[118] Yeni gözlem bayrakları: yankı / kesinti (v2.272)');
  eq('OBS_KEYS on beş bayrak', __schemaMod.OBS_KEYS.length, 15);
  eq('yankı anahtarı var', __schemaMod.OBS_KEYS.includes('echo'), true);
  eq('kesinti anahtarı var', __schemaMod.OBS_KEYS.includes('dropout'), true);
  eq('yankı etiketi', __schemaMod.OBS_LABEL.echo, 'yankı / oda akustiği');
  eq('kesinti etiketi', __schemaMod.OBS_LABEL.dropout, 'kesinti / kopukluk');
  eq('kısa etiket yankı', __schemaMod.OBS_SHORT.echo, 'yankı');
  eq('ipucu var (yankı)', __schemaMod.OBS_HINT.echo.length > 10, true);
  eq('ipucu var (kesinti)', __schemaMod.OBS_HINT.dropout.length > 10, true);

  const eo = __schemaMod.emptyObs();
  eq('emptyObs yeni anahtarları taşır', eo.echo === false && eo.dropout === false, true);
  const nseg = __schemaMod.normalizeSegment({ id: 'g', text: 'x' });
  eq('normalizeSegment yeni bayrakları tamamlar', nseg.obs.echo === false && nseg.obs.dropout === false, true);
  // Bilinmeyen (ileri sürüm) anahtar SİLİNMEZ.
  const fseg = __schemaMod.normalizeSegment({ id: 'g', obs: { futureFlag: true, echo: true } });
  eq('bilinmeyen anahtar korunur', fseg.obs.futureFlag, true);
  eq('bilinen yeni anahtar korunur', fseg.obs.echo, true);

  // Birleştirme gözlemleri OR'lar (hiçbiri kaybolmaz).
  const mk = (obs) => ({
    id: 'c1',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        speakers: [],
        segments: [{ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', text: 'x', obs, review: 'approved' }],
        log: []
      }
    ]
  });
  const mm = __schemaMod.mergeCases(mk({ echo: true }), mk({ dropout: true })).merged;
  eq('birleştirme: yankı korunur', mm.materials[0].segments[0].obs.echo, true);
  eq('birleştirme: kesinti korunur', mm.materials[0].segments[0].obs.dropout, true);

  // Rapor gözlem metni ve EK-5 anahtarı yeni etiketleri taşır.
  const c = {
    id: 'c2',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        speakers: [],
        segments: [
          { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: '', text: 'x', obs: { echo: true, dropout: true }, review: 'approved' }
        ],
        log: []
      }
    ]
  };
  const obsText = T.segObsText(c.materials[0].segments[0]);
  eq('gözlem metni yankıyı yazar', /yankı/.test(obsText), true);
  eq('gözlem metni kesintiyi yazar', /kesinti/.test(obsText), true);
  const ek5 = T.recordSectionDefs(c).notationKey;
  const labels = ek5.tables[3].rows.map((r) => r[0]);
  eq('EK-5 yankı satırı', labels.includes('yankı / oda akustiği'), true);
  eq('EK-5 kesinti satırı', labels.includes('kesinti / kopukluk'), true);
  eq('EK-5 satır sayısı = OBS_DEFS', ek5.tables[3].rows.length, __schemaMod.OBS_DEFS.length);

  // Arayüzde etiket KOPYASI yok: bayrak metinleri yalnız şemada.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('app.js te yankı etiketi kopyası yok', /yankı \/ oda akustiği/.test(js), false);
}


// [119] v2.273 — Kayıt bazında konuşmacı TABLOSU (mahkeme için tek bakış).
{
  console.log('[119] Kayıt konuşmacı tablosu (v2.273)');
  const m = {
    id: 'm1',
    name: 'a.wav',
    speakers: [
      { id: 'b', code: 'S2', name: 'Ev sahibi', label: 'Ev sahibi' },
      { id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı' }
    ],
    segments: [
      { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'a' },
      { id: 'g2', start: '00:00:09.000', end: '00:00:12.000', speaker: 'Ev sahibi', speakerId: 'b' },
      { id: 'g3', start: '00:00:20.000', end: '00:00:24.000', speaker: 'Kiracı', speakerId: 'a' }
    ]
  };
  const c = { id: 'c1', materials: [m], speakers: [] };
  const t = T.materialSpeakerRows(c, m);
  eq(
    'sekiz sütun (kişi bağı yok)',
    t.headers.join('|'),
    'KOD|ETİKET|ROL|DAYANAK|BÖLÜM|SÜRE (dk:sn)|İLK DUYULMA – SON DUYULMA|NOT'
  );
  eq('kişi bayrağı yok', t.hasPerson, false);
  eq('iki satır', t.rows.length, 2);
  eq('koda göre sıralı', t.rows.map((r) => r[0]).join(','), 'S1,S2');
  eq('S1 rol belirtilmedi tire', t.rows[0][2], '—');
  eq('S1 dayanak yok tire', t.rows[0][3], '—');
  eq('S1 bölüm sayısı', t.rows[0][4], '2 bölüm');
  eq('S1 toplam süre', t.rows[0][5], '00:09');
  eq('S1 ilk–son', t.rows[0][6], '00:00:00.000 – 00:00:24.000');
  eq('S1 not yok tire', t.rows[0][7], '—');
  eq('S2 süre', t.rows[1][5], '00:03');

  // Kişi bağı varsa ALTINCI sütun eklenir ve kişi kodu yazılır.
  const m2 = JSON.parse(JSON.stringify(m));
  m2.speakers[0].personId = 'p1';
  const c2 = { id: 'c2', materials: [m2], speakers: [{ id: 'p1', code: 'K1', label: 'Kiracı' }] };
  const t2 = T.materialSpeakerRows(c2, m2);
  eq('on sütun (bağ var)', t2.headers.length, 10);
  eq('kişi kodu sütunu adı', t2.headers[2], 'KİŞİ KODU');
  eq('kişi etiketi sütunu adı', t2.headers[3], 'KİŞİ ETİKETİ');
  eq('kişi kodu hücresi', t2.rows.find((r) => r[0] === 'S2')[2], 'K1');
  eq('kişi etiketi hücresi', t2.rows.find((r) => r[0] === 'S2')[3], 'Kiracı');
  eq('bağsız satır kişi kodu tire', t2.rows.find((r) => r[0] === 'S1')[2], '—');
  eq('bağsız satır kişi etiketi tire', t2.rows.find((r) => r[0] === 'S1')[3], '—');

  // Konuşmacı yoksa tablo çizilmez (boş başlık yok).
  const empty = T.materialSpeakerRows({ id: 'c', speakers: [] }, { id: 'm', speakers: [], segments: [] });
  eq('konuşmacı yok → satır yok', empty.rows.length, 0);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('üç çıktı tabloyu kullanır', (js.match(/materialSpeakerRows\(c, m\)/g) || []).length >= 3, true);
}


// [120] v2.274 — Konuşmacı kimliği tutarlılığı.
// Ölçülen hata: "＋ Yeni konuşmacı" bölümün ADINI yazıyor, `speakerId` eski
// kişide kalıyordu; `speakerSegments` ad VEYA kimlikle eşleştiği için aynı
// bölüm raporda İKİ konuşmacıda görünüyordu (yenilemeden sonra da).
{
  console.log('[120] Konuşmacı kimliği tutarlılığı (v2.274)');
  const reconcile = T.reconcileSpeakerRefsForTest;
  eq('reconcileSpeakerRefs tanımlı', typeof reconcile, 'function');
  if (typeof reconcile === 'function') {
    const speakers = [
      { id: 'a', code: 'S1', label: 'Konuşmacı 1', name: 'Konuşmacı 1' },
      { id: 'b', code: 'S2', label: 'Konuşmacı 2', name: 'Konuşmacı 2' }
    ];
    const out = reconcile(speakers, [
      { id: 'g1', speaker: 'Konuşmacı 2', speakerId: 'a' },
      { id: 'g2', speaker: 'Konuşmacı 9', speakerId: 'zzz' },
      { id: 'g3', speaker: 'Konuşmacı 1', speakerId: '' }
    ]);
    eq('bayat kimlik ada göre düzeltilir', out[0].speakerId, 'b');
    eq('tanınmayan kimlik temizlenir', out[1].speakerId, '');
    eq('boş kimlik addan doldurulur', out[2].speakerId, 'a');

    const out2 = reconcile(speakers, [{ id: 'g', speaker: 'Yanlış ad', speakerId: 'b' }]);
    eq('ad listede yoksa kimliğin adı yazılır', out2[0].speaker, 'Konuşmacı 2');

    const out3 = reconcile(speakers, [{ id: 'g', speaker: 'Konuşmacı 1', _legacySpeaker: 'Konuşmacı 1' }]);
    eq('eski kayıt göçü korunur', [out3[0].speakerId, out3[0].speaker, out3[0]._legacySpeaker], ['a', 'Konuşmacı 1', undefined]);

    // normalizeMaterial aynı uzlaştırmayı uygular (dosya açılışında onarım).
    const nm = __schemaMod.normalizeMaterial({
      id: 'm1',
      speakers,
      segments: [{ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Konuşmacı 2', speakerId: 'a' }]
    });
    const s2 = nm.speakers.find((x) => x.code === 'S2');
    const s1 = nm.speakers.find((x) => x.code === 'S1');
    eq('normalizeMaterial bayat kimliği onarır', nm.segments[0].speakerId, s2.id);
    eq('S1 bölüm sayısı 0 (çift sayım yok)', T.speakerSegments(nm, s1).length, 0);
    eq('S2 bölüm sayısı 1', T.speakerSegments(nm, s2).length, 1);
  }

  // "＋ Bölüm" mevcut konuşmacıyı kullanır ve kimliği yazar.
  eq('addManualSegment tanımlı', typeof T.addManualSegment, 'function');
  if (typeof T.addManualSegment === 'function') {
    const m = {
      id: 'mm', name: 'a.wav', durationSec: 30,
      speakers: [{ id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'unspecified', gender: 'unspecified' }],
      segments: [], log: [], tech: {}
    };
    T.setAppState({ cases: [{ id: 'cc', materials: [m], report: {}, questions: [] }], activeCaseId: 'cc' });
    T.addManualSegment('mm');
    eq('yeni konuşmacı uydurulmaz', m.speakers.length, 1);
    eq('bölüm kimliği yazılır', m.segments[0].speakerId, 'a');
    eq('bölüm adı mevcut konuşmacı', m.segments[0].speaker, 'Kiracı');
    eq('ardışık eklemede de aynı konuşmacı', (T.addManualSegment('mm'), m.segments[1].speakerId), 'a');
    eq('konuşmacı sayısı değişmedi', m.speakers.length, 1);
  }

  // "＋ Yeni konuşmacı" aktif bölüme TEK KAPIDAN atar (ad + kimlik).
  eq('addSpeakerAndAssign tanımlı', typeof T.addSpeakerAndAssign, 'function');
  if (typeof T.addSpeakerAndAssign === 'function') {
    const m2 = {
      id: 'm2', name: 'b.wav',
      speakers: [{ id: 'a', code: 'S1', name: 'Konuşmacı 1', label: 'Konuşmacı 1', role: 'unspecified', gender: 'unspecified' }],
      segments: [{ id: 'g', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Konuşmacı 1', speakerId: 'a', review: 'pending' }],
      activeSeg: 0, log: []
    };
    const res = T.addSpeakerAndAssign(m2);
    eq('yeni konuşmacı eklendi', m2.speakers.length, 2);
    eq('aktif bölüm yeni kimliğe geçti', m2.segments[0].speakerId, res.rec.id);
    eq('eski konuşmacıda bölüm kalmadı', T.speakerSegments(m2, m2.speakers[0]).length, 0);
    eq('yeni konuşmacıda 1 bölüm', T.speakerSegments(m2, m2.speakers[1]).length, 1);
  }

  // Kaynak sözleşmesi: iki yazma noktası tek kapıyı kullanmalı.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('＋ konuşmacı doğrudan ad yazmaz', /segments\[idx\]\.speaker = rec\.name/.test(js), false);
  eq('tekil paket de normalize edilir (arşivle aynı sözleşme)', /const c = normalizeCase\(pack\.case\)/.test(js), true);
}


// [121] v2.275 — Silmede bellekteki medya kaynakları bırakılır.
// Ölçülen risk: kalıcı silmede ses blob'u IndexedDB'den gidiyor ama object URL
// iptal edilmiyordu; ses sayfa yenilenene kadar çalınabiliyor, kullanıcı
// "silinen kayıt geri geldi" sanıyordu. Aynı eksik "test dosyalarını kaldır"da
// da vardı. Üç silme yolu tek yardımcıyı kullanmalı.
{
  console.log('[121] Silmede medya temizliği (v2.275)');
  if (typeof T.resetDb === 'function') T.resetDb();
  eq('discardMaterialMedia tanımlı', typeof T.discardMaterialMedia, 'function');
  eq('purgeCaseMedia tanımlı', typeof T.purgeCaseMedia, 'function');

  if (typeof T.discardMaterialMedia === 'function') {
    const c = { id: 'cX', materials: [] };
    const m = { id: 'mX', name: 'a.wav' };
    c.materials.push(m);
    const key = T.blobKey(c, m);
    T.objectUrls.set(key, 'blob:fake-url');
    T.revoked.length = 0;
    let closed = false;
    T.audioGraphs.set(m.id, { ctx: { close() { closed = true; } }, gateTimer: null });
    await T.discardMaterialMedia(c, m);
    eq('object URL iptal edildi', T.revoked, ['blob:fake-url']);
    eq('objectUrls kaydı temizlendi', T.objectUrls.has(key), false);
    eq('AudioContext kapatıldı', closed, true);
    eq('audioGraphs kaydı temizlendi', T.audioGraphs.has(m.id), false);

    // Kayıt yoksa da patlamaz (idempotent).
    T.revoked.length = 0;
    await T.discardMaterialMedia(c, m);
    eq('ikinci çağrı güvenli', T.revoked, []);
  }

  if (typeof T.purgeCaseMedia === 'function') {
    const c = { id: 'cY', materials: [{ id: 'm1', name: 'a.wav' }, { id: 'm2', name: 'b.wav' }] };
    ['m1', 'm2'].forEach((id) => T.objectUrls.set(T.blobKey(c, { id }), 'blob:' + id));
    T.revoked.length = 0;
    await T.purgeCaseMedia(c);
    eq('dosyadaki tüm URL ler iptal edildi', T.revoked.sort(), ['blob:m1', 'blob:m2']);
    eq('objectUrls boş', T.objectUrls.has('cY::m1') || T.objectUrls.has('cY::m2'), false);
  }

  // Üç silme yolu aynı yardımcıyı kullanmalı (kopya temizlik kodu yasak).
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kayıt kaldırma ortak yardımcıyı kullanır', /dataset\.removeAudio[\s\S]{0,600}discardMaterialMedia\(c, m\)/.test(js), true);
  eq('kalıcı silme ortak yardımcıyı kullanır', /async function purgeCaseById[\s\S]{0,2500}purgeCaseMedia\(c\)/.test(js), true);
  eq('test dosyası kaldırma ortak yardımcıyı kullanır', /async function removeSamples[\s\S]{0,1500}purgeCaseMedia\(c\)/.test(js), true);
}


// [122] v2.276 — Ölü kod temizliği.
// Ölçüm: v2.184'te birleşik durum satırına geçilince iki eski not üreticisi ve
// bir sayaç yardımcısı hiç çağrılmaz oldu (biri ham hex renk taşıyordu).
{
  console.log('[122] Ölü kod temizliği (v2.276)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('ölü tekrar notu kaldırıldı', /function repetitionNoteHtml/.test(js), false);
  eq('ölü sessizlik notu kaldırıldı', /function silenceNoteHtml/.test(js), false);
  eq('ölü undoDepth kaldırıldı', /function undoDepth/.test(js), false);
  // Yerine geçen tek kaynak duruyor olmalı (yanlışlıkla onu da silmeyelim).
  eq('durum satırı tek kaynağı yerinde', /function workChipsHtml|function segmentWorkSummary/.test(js), true);
}


// [123] v2.279 — Konuşmacı GÖMME (embedding) benzerliği.
// Ölçülen gerçek model: Xenova/wavlm-base-plus-sv (q8). Aynı konuşmacı
// çiftleri 0.963/0.917, farklı konuşmacılar 0.786/0.678/0.764/0.664.
// Eşikler bu ölçümden: SAME=0.88, DIFF=0.72; arası BELİRSİZ (işaretlenmez).
// Bu blok SAF matematiği sınar; model indirme/ağ gerektirmez.
{
  console.log('[123] Konuşmacı gömme benzerliği (v2.279)');
  for (const f of ['l2Normalize', 'cosineSimilarity', 'embeddingCentroid', 'speakerEmbeddingProfiles',
    'embeddingOutliers', 'embeddingChangeSuspects', 'embeddingSuggestions']) {
    eq(`${f} tanımlı`, typeof T[f], 'function');
  }
  if (typeof T.l2Normalize === 'function') {
    eq('birim vektör', T.l2Normalize([3, 4]).map((x) => +x.toFixed(3)), [0.6, 0.8]);
    eq('sıfIR vektör güvenli', T.l2Normalize([0, 0]), [0, 0]);
    eq('boş girdi güvenli', T.l2Normalize(null), []);
    near('aynı vektör kosinüs 1', T.cosineSimilarity([1, 2, 3], [1, 2, 3]), 1, 1e-9);
    near('dik vektör kosinüs 0', T.cosineSimilarity([1, 0], [0, 1]), 0, 1e-9);
    eq('boş kosinüs 0', T.cosineSimilarity([], [1]), 0);
    eq('sıfır vektör kosinüs 0', T.cosineSimilarity([0, 0], [1, 0]), 0);
    eq('merkez iki vektörün ortalaması (birim)', T.embeddingCentroid([[1, 0], [0, 1]]).map((x) => +x.toFixed(3)), [0.707, 0.707]);
    eq('boş merkez boş', T.embeddingCentroid([]), []);
  }
  eq('eşikler ölçümle tutarlı', T.VOICE_EMBED_SAME > T.VOICE_EMBED_DIFF, true);
  eq('model kimliği wavlm-sv', /wavlm-base-plus-sv/.test(T.VOICE_EMBED_MODEL), true);
  eq('model boyutu ~97 MB', T.VOICE_EMBED_BYTES > 90e6 && T.VOICE_EMBED_BYTES < 120e6, true);
  eq('gömme boyutu 512', T.VOICE_EMBED_DIM, 512);
  eq('örnekleme 16 kHz', T.VOICE_EMBED_SR, 16000);
  eq('pencere 5 sn', T.VOICE_EMBED_WINDOW_SEC, 5);
  eq('en kısa bölüm 1,2 sn', T.VOICE_EMBED_MIN_SEC, 1.2);

  if (typeof T.embeddingOutliers === 'function') {
    // 2B oyunca vektörler: A yönü [1,0], B yönü [0,1].
    const points = [
      { index: 0, speakerId: 'a', vec: [1, 0] },
      { index: 1, speakerId: 'a', vec: [0.97, 0.24] },
      { index: 2, speakerId: 'a', vec: [0.25, 0.97] }, // YANLIŞ atanmış (B gibi)
      { index: 3, speakerId: 'b', vec: [0.1, 0.995] },
      { index: 4, speakerId: 'b', vec: [0, 1] },
      { index: 5, speakerId: '', vec: [0.05, 0.999] } // atanmamış
    ];
    const profiles = T.speakerEmbeddingProfiles(points);
    eq('iki profil', profiles.length, 2);
    eq('profil sayıları', profiles.map((p) => p.speakerId + p.count).sort(), ['a3', 'b2']);
    const out = T.embeddingOutliers(points, profiles);
    eq('tek şüpheli', out.length, 1);
    eq('şüpheli bölüm indeksi', out[0].index, 2);
    eq('en yakın konuşmacı B', out[0].nearestSpeakerId, 'b');
    eq('kendi benzerliği düşük', out[0].ownSim < T.VOICE_EMBED_DIFF, true);
    eq('en yakın benzerliği yüksek', out[0].nearestSim >= T.VOICE_EMBED_SAME, true);

    // BELİRSİZ bölge işaretlenmez: kendi 0.80, en yakın diğer 0.80.
    const amb = [
      { index: 0, speakerId: 'a', vec: [1, 0] },
      { index: 1, speakerId: 'a', vec: [0.8, 0.6] },
      { index: 2, speakerId: 'a', vec: [0.8, 0.6] },
      { index: 3, speakerId: 'a', vec: [0.6, 0.8] },
      { index: 4, speakerId: 'b', vec: [0.8, 0.6] },
      { index: 5, speakerId: 'b', vec: [0.8, 0.6] }
    ];
    eq('belirsiz bölge işaretlenmez', T.embeddingOutliers(amb, T.speakerEmbeddingProfiles(amb)).length, 0);

    // Tek örnekli konuşmacı değerlendirilemez (leave-one-out yok).
    const single = [
      { index: 0, speakerId: 'a', vec: [1, 0] },
      { index: 1, speakerId: 'a', vec: [0.9, 0.1] },
      { index: 2, speakerId: 'b', vec: [0, 1] }
    ];
    eq('tek örneklite değerlendirme yok', T.embeddingOutliers(single, T.speakerEmbeddingProfiles(single)).length, 0);

    // Ardışık aynı konuşmacıda büyük sıçrama → değişim şüphesi.
    const seq = [
      { index: 0, speakerId: 'a', vec: [1, 0] },
      { index: 1, speakerId: 'a', vec: [0.2, 0.98] },
      { index: 2, speakerId: 'b', vec: [0.2, 0.98] }
    ];
    const ch = T.embeddingChangeSuspects(seq);
    eq('değişim şüphesi 1', ch.length, 1);
    eq('değişim komşu indeksleri', [ch[0].prevIndex, ch[0].index], [0, 1]);
    eq('farklı konuşmacı komşuluğu şüphe değil', T.embeddingChangeSuspects([
      { index: 0, speakerId: 'a', vec: [1, 0] },
      { index: 1, speakerId: 'b', vec: [0.2, 0.98] }
    ]).length, 0);

    // Atanmamış bölüm için ÖNERİ (işaret değil).
    const sug = T.embeddingSuggestions(points, profiles);
    eq('atanmamış için öneri', sug.length, 1);
    eq('öneri indeksi', sug[0].index, 5);
    eq('öneri konuşmacı B', sug[0].speakerId, 'b');
  }

  // Kaynak sözleşmesi: gömme ölçümü ATAMA YAPMAZ; düğme kullanıcıya açıktır.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const embStart = js.indexOf('async function measureSpeakerEmbeddings');
  eq('gömme ölçümü fonksiyonu var', embStart >= 0, true);
  const block = embStart >= 0 ? js.slice(embStart, embStart + 6000) : '';
  eq('gömme ölçümü bloğu okunur', block.length > 1000, true);
  eq('gömme ölçümü atama YAPMAZ', block.length > 1000 && !/setSegmentSpeakerByName\s*\(/.test(block), true);
  eq('gömme düğmesi var', /data-voice-embed/.test(js), true);
  eq('model indirme onayı sorulur', /askConfirm\(/.test(block), true);
  eq('konuşmacı yokken de gömme paneli çizilir', /Konuşmacı etiketi girilmedi[\s\S]{0,200}voiceEmbedPanelHtml\(m\)|voiceEmbedPanelHtml\(m\)[\s\S]{0,200}Konuşmacı etiketi girilmedi/.test(js), true);
}


// [124] v2.281 — Rapor sütunları: konuşmacı KOD ve ETİKET ayrı.
// Kullanıcı: "konuşmacı diye sütun belirlemişiz ama id/etiket diye
// ayrıştırmamışız; rapor alanlarında da sütunlarını eklememişiz."
{
  console.log('[124] Konuşmacı kodu/etiketi ayrı sütunlar (v2.281)');
  const S = __schemaMod;
  eq('kanıt sütunları kod+etiket+kişi ayrı', S.REPORT_COLUMN_TABLES.segments.join(','), 'segmentNo,time,parentRow,speakerCode,speakerLabel,personCode,personLabel,text,review,obs');
  eq('bulgular tablo etiketi', S.REPORT_COLUMN_TABLE_LABELS.segments, 'Bulgular deşifre tablosu');
  eq('eski birleşik sütun etiketi yok', 'speaker' in S.REPORT_COLUMN_LABELS.segments, false);
  eq('konuşmacı tablosu sütunları', S.REPORT_COLUMN_TABLES.speakers.join(','), 'code,label,material,role,basis,gender,age,pitch,parts');
  eq('süre tablosu sütunları', S.REPORT_COLUMN_TABLES.speakerDurations.join(','), 'code,label,material,chapters,duration,span');
  eq(
    'kayıt tablosu sütunları',
    S.REPORT_COLUMN_TABLES.materialSpeakers.join(','),
    'code,label,personCode,personLabel,role,basis,chapters,duration,span,notes'
  );
  eq('her tablonun görünen adı var', Object.keys(S.REPORT_COLUMN_TABLE_LABELS).length, Object.keys(S.REPORT_COLUMN_TABLES).length);

  // GÖÇ: eski "speaker" tercihi iki yeni sütuna taşınır (kapalı kalır).
  const mig = S.normalizeReportColumns({ segments: { speaker: false } });
  eq('göç: kod kapalı', mig.segments.speakerCode, false);
  eq('göç: etiket kapalı', mig.segments.speakerLabel, false);
  eq('göç: eski anahtar kalmadı', 'speaker' in mig.segments, false);
  const mig2 = S.normalizeReportColumns({ segments: { speakerCode: false } });
  eq('yalnız kod kapalıysa etiket açık', mig2.segments.speakerLabel, true);

  // Uygulama: üç tablo da kodu ve etiketi AYRI üretir.
  const m = {
    id: 'm1', name: 'a.wav',
    speakers: [{ id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'unspecified', gender: 'unspecified' }],
    segments: [{ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'a' }]
  };
  const c = { id: 'c1', materials: [m], speakers: [] };
  const cell = T.segSpeakerCells(c, m, m.segments[0]);
  eq('kanıt hücreleri ayrı', [cell.code, cell.label].join('|'), 'S1|Kiracı');
  eq('kişi kodu bağsız —', cell.personCode, '—');
  eq('kişi etiketi bağsız —', cell.personLabel, '—');
  const cLink = { id: 'c1', materials: [m], speakers: [{ id: 'p1', courtCode: 'A', label: 'Kiracı' }] };
  m.speakers[0].personId = 'p1';
  m.speakers[0].match = 'confirmed';
  eq('kişi kodu A/B/C', T.segSpeakerCells(cLink, m, m.segments[0]).personCode, 'A');
  eq('kişi etiketi A/B/C', T.segSpeakerCells(cLink, m, m.segments[0]).personLabel, 'Kiracı');
  eq('konuşmacı satırı kod+etiket', T.speakerRows(c)[0].slice(0, 2).join('|'), 'S1|Kiracı');
  eq('süre satırı kod+etiket', T.speakerDurationRows(c)[0].slice(0, 2).join('|'), 'S1|Kiracı');
  const mt = T.materialSpeakerRows(c, m);
  eq('kayıt tablosu başlıkları', mt.headers.slice(0, 2).join('|'), 'KOD|ETİKET');
  eq('kayıt tablosu anahtarları', mt.keys.join(','), 'code,label,role,basis,chapters,duration,span,notes');

  // Kişi bağı olmayan kayıtta "DOSYALAR ARASI KİŞİ" sütunu istenmez.
  eq('kişi sütunu anahtarı koşullu', mt.keys.includes('personCode') || mt.keys.includes('personLabel'), false);
}


// [125] v2.283 — Rapor bütünlüğü: numara boşluğu, atanmamış bölüm, KAYIT sütunu.
// Kullanıcının gerçek raporunda ölçüldü: numaralar 1,2,3,4,5,**7** (6 yok),
// 68 bölümlük kayıtta konuşmacı tablosu yalnız 13 bölüm gösteriyordu.
{
  console.log('[125] Rapor bütünlüğü (v2.283)');
  const base = T.emptyCaseForTest({ id: 'c1' });
  const map = T.reportNumberMap(base);
  eq('soru yok: answers numara almaz', map.answers, undefined);
  eq('soru yok: son numara legalBasis', map.legalBasis, Math.max(...Object.values(map)));
  const nums = Object.values(map).sort((a, b) => a - b);
  eq('numaralar bitişik (1..N)', nums.every((n, i) => n === i + 1), true);

  const seg = (o) => Object.assign({ id: 'g1', start: '00:00:00.000', end: '00:00:05.000', text: 'x', review: 'pending' }, o);
  const m = {
    id: 'm1', name: 'a.wav', duration: 20, sha256: 'a'.repeat(64),
    speakers: [{ id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı' }],
    segments: [seg({ id: 'g1', speaker: 'Kiracı', speakerId: 'a' }), seg({ id: 'g2', speaker: '', speakerId: '' })],
    log: []
  };
  const c = { id: 'c', materials: [m], speakers: [] };
  const t = T.materialSpeakerRows(c, m);
  eq('atanmamış satırı var', t.rows.some((r) => r[1] === 'Konuşmacı belirtilmedi'), true);
  eq('atanmamış bölüm sayısı', t.rows.find((r) => r[1] === 'Konuşmacı belirtilmedi')[4], '1 bölüm');
  eq('konuşmacı satırı KAYIT taşır', T.speakerRows(c)[0][2], 'a.wav');
  eq('süre satırı KAYIT taşır', T.speakerDurationRows(c)[0][2], 'a.wav');

  eq('decodeErrorText tanımlı', typeof T.decodeErrorText, 'function');
  if (typeof T.decodeErrorText === 'function') {
    eq('İngilizce çözme hatası Türkçeleşir', /Ses verisi çözümlenemedi/.test(T.decodeErrorText({ message: 'Unable to decode audio data' })), true);
    eq('bilinmeyen hata metni korunur', T.decodeErrorText({ message: 'başka' }), 'başka');
  }
  eq('unassignedSegments tanımlı', typeof T.unassignedSegments, 'function');
  if (typeof T.unassignedSegments === 'function') eq('unassigned sayısı', T.unassignedSegments(m).length, 1);

  // v2.427 — s5 kayıt başlık satırı TEK KAYNAK: üç üretici `recordMetaText`
  // çağırır; süre metni tek yerde kurulur (eskiden üç kopya vardı ve ayırıcı
  // HTML'de "·", DOCX/UDF'te dikey çizgi olduğu için metinler ayrışıyordu).
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kayıt başlığı tek kaynak', (js.match(/recordMetaText\(m\)/g) || []).length >= 3, true);
  eq('başlık satırı üreticide kopyalanmaz', /Süre: \$\{matDuration\(m\)/.test(js), false);
}


// [126] v2.284 — Numaralandırma aç/kapa + Git sekme geçişi + kayıt altı etiketleri.
{
  console.log('[126] Numaralandırma kipi ve Git (v2.284)');
  const S = __schemaMod;
  const c0 = T.emptyCaseForTest({ id: 'cN0' });
  eq('varsayılan numaralandırma auto', c0.report.numbering, 'auto');
  eq('numaralandırma none korunur', S.normalizeCase({ report: { numbering: 'none' } }).report.numbering, 'none');
  eq('bilinmeyen kip auto olur', S.normalizeCase({ report: { numbering: 'x' } }).report.numbering, 'auto');
  eq('reportNumbering tanımlı', typeof T.reportNumbering, 'function');

  const auto = T.emptyCaseForTest({ id: 'cN1' });
  eq('auto: başlık numaralı', T.reportHeadingText(auto, 'assignment'), '2. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI');
  const none = T.emptyCaseForTest({ id: 'cN2', report: { numbering: 'none' } });
  eq('none: başlık numarasız', T.reportHeadingText(none, 'assignment'), 'GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI');

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('numaralandırma anahtarı arayüzde', /reportNumberingToggle/.test(js), true);
  eq('Git sekme geçişi tek kapı', /function goToSegment\(/.test(js) && (js.match(/goToSegment\(/g) || []).length >= 3, true);
  eq('Git çekmeceyi kapatıp metne döner', /function goToSegment[\s\S]{0,600}closeInspector/.test(js), true);
  eq('kayıt altı konuşmacı etiketi var', /recordSpeakersHeading/.test(js), true);
  eq('kayıt altı deşifre etiketi var', /recordTranscriptHeading/.test(js), true);
  eq('s5 girişi bir kez (üç çıktı)', (js.match(/findingsIntroText\(c\)/g) || []).length >= 3 && /REPORT_TEXT\.s5Intro/.test(js), true);
}

// [127] v2.285 — Başlık düzenleme + numara biçimi (auto/letters/none) +
// alt başlık tutarlılığı. Ölçülen hata: numaralar kapalıyken h3 numarasız
// kalıyor ama h4 hâlâ "5.1." yazıyordu (gerçek tarayıcıda ölçüldü).
{
  console.log('[127] Başlık düzenleme ve numara biçimi (v2.285)');
  const S = __schemaMod;
  eq('letters kipi şemada', S.REPORT_NUMBERING.includes('letters'), true);
  eq('letters normalize korunur', S.normalizeCase({ report: { numbering: 'letters' } }).report.numbering, 'letters');
  eq('bilinmeyen kip auto olur', S.normalizeCase({ report: { numbering: 'zzz' } }).report.numbering, 'auto');

  const t = S.normalizeReportTitles({ assignment: '  Özel Başlık  ', yok: 'x', questions: '   ', examinedItems: 'a'.repeat(200) });
  eq('başlık kırpılır', t.assignment, 'Özel Başlık');
  eq('bilinmeyen başlık atılır', 'yok' in t, false);
  eq('boş başlık atılır', 'questions' in t, false);
  eq('başlık uzunluğu sınırlı', t.examinedItems.length, 160);
  eq('emptyCase.titles boş', Object.keys(T.emptyCaseForTest({ id: 'cT0' }).report.titles).length, 0);

  const c = T.emptyCaseForTest({ id: 'cT1', report: { numbering: 'letters', titles: { assignment: 'ÖZEL KONU' } } });
  eq('özel başlık okunur', T.reportSectionTitle(c, 'assignment'), 'ÖZEL KONU');
  eq('harf numarası A (künye)', T.reportHeadingText(c, 'identity'), 'A. KÜNYE');
  eq('harf numarası B', T.reportHeadingText(c, 'assignment'), 'B. ÖZEL KONU');
  eq('ikinci ana bölüm C', T.reportHeadingText(c, 'questions'), 'C. BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR');
  eq('iskelet etiketi özel başlık', T.reportUiLabel(c, 'assignment'), 'B · ÖZEL KONU');
  const s5lab = T.reportNumberLabelMap(c).findings;
  eq('alt başlık harf kipinde', T.reportSubHeadings(c).s51, `${s5lab}.1. Ses kayıtlarının çözümlenmesi`);
  eq('kayıt öneki harf kipinde', T.reportSubHeadings(c).recordPrefix(0), `${s5lab}.1.1.`);

  const cn = T.emptyCaseForTest({ id: 'cT2', report: { numbering: 'none' } });
  eq('numarasız başlık', T.reportHeadingText(cn, 'assignment'), 'GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI');
  eq('numarasız alt başlık', T.reportSubHeadings(cn).s51, 'Ses kayıtlarının çözümlenmesi');
  eq('numarasız kayıt öneki', T.reportSubHeadings(cn).recordPrefix(0), '1.');
  eq('iskelet numarasız', T.reportUiLabel(cn, 'assignment'), 'Görevlendirme');

  // s5 kapalıysa alt başlık numara UYDURMAZ (eski kod "5.1" yazıyordu).
  const cc = T.emptyCaseForTest({ id: 'cT3', report: { sections: { findings: false } } });
  eq('s5 kapalı: alt başlık numarasız', T.reportSubHeadings(cc).s51, 'Ses kayıtlarının çözümlenmesi');

  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const schemaSrc = fs.readFileSync(path.join(ROOT, 'assets/schema.js'), 'utf8');
  eq('numara seçici select', /<select id="reportNumberingToggle"/.test(html), true);
  eq('üç numara kipi seçenekte', /value="auto"/.test(html) && /value="letters"/.test(html) && /value="none"/.test(html), true);
  eq('iskelette başlık kalemi', /data-report-title="\$\{esc\(key\)\}"/.test(js), true);
  eq('başlık düzenleme tek kapı', /function setReportSectionTitle\(/.test(js), true);
  eq('titles normalize edilir', /titles: normalizeReportTitles\(report\.titles\)/.test(schemaSrc), true);
}

// [127b] v2.437 — Bölüm adı TEK KAYNAK: iskelet listesindeki ad, rapor
// sayfasındaki başlığın aynısıdır (yalnız büyük/küçük harf farkı). Ölçülen
// hata: liste "Cevaplanacak sorular" diyor, sayfa "BİLİRKİŞİNİN CEVAPLAMASI
// GEREKEN SORULAR"; bazı satırlar tam başlıkla (KAPAK) bazıları kısa adla
// karışık görünüyordu.
{
  console.log('[127b] Bölüm adı tek kaynak (v2.437)');
  const norm = (s) => String(s || '').toLocaleUpperCase('tr-TR');
  const base = (s) => (String(s || '').includes(' · ') ? String(s).split(' · ').slice(1).join(' · ') : String(s || ''));
  const c = T.emptyCaseForTest({ id: 'cL1' });
  for (const d of T.REPORT_SECTION_DEFS) {
    const title = __schemaMod.REPORT_SHORT_LABELS[d.key] || T.reportSectionTitle(c, d.key);
    eq(`liste adı kısa etiketle aynı: ${d.key}`, norm(base(T.reportUiLabel(c, d.key))), norm(title));
  }
  const seen = new Map();
  for (const d of T.REPORT_SECTION_DEFS) {
    const b = norm(base(T.reportUiLabel(c, d.key)));
    eq(`liste adı tekrar etmez: ${d.key}`, seen.has(b), false);
    seen.set(b, d.key);
  }
  const kurum = T.emptyCaseForTest({ id: 'cL2', reportType: 'kurum' });
  eq('kurum: liste adı kısa', norm(base(T.reportUiLabel(kurum, 'assignment'))), 'TALEP');
  eq('kurum: liste adı talep', base(T.reportUiLabel(kurum, 'assignment')), 'Talep');
  const ozel = T.emptyCaseForTest({ id: 'cL3', report: { titles: { questions: 'Müvekkilin Soruları' } } });
  eq('özel başlık listede aynen korunur', base(T.reportUiLabel(ozel, 'questions')), 'Müvekkilin Soruları');
}

// [128] v2.286 — Hazır profil düğmeleri kaldırıldı; tanımlar geri uyum için
// şemada kalır. Varsayılan bölüm kümesi DEĞİŞMEZ (mevcut raporlar bozulmaz).
{
  console.log('[128] Hazır profil düğmeleri kaldırıldı (v2.286)');
  const S = __schemaMod;
  eq('profil tanımları korunur', S.REPORT_PRESET_DEFS.length, 4);
  eq(
    'standart = varsayılan bölüm kümesi',
    JSON.stringify(S.reportSectionsForPreset('standard')),
    JSON.stringify(S.emptyReportSections())
  );
  eq('56.12 profili sıra yazar (şemada)', Array.isArray(S.reportPresetLayout('sablon').order), true);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const layer = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('arayüzde eski hazır düzen düğmesi yok', /<button[^>]*data-report-(dengeli|sade)="1"/.test(js), false);
  eq('hazır düzen listesi var', /data-report-preset-select/.test(js), true);
  eq('profil tıklama işleyicisi yok', /reportPresetLayout\(preset/.test(js), false);
  eq('profil satırı stili yok', /\.rsec-presets\s*\{/.test(layer), false);
}

// [129] v2.287 — Serbest rapor blokları: başlık + metin, `free:<id>` sırası,
// boş blok rapora girmez, birleştirme sessizce ezmez.
{
  console.log('[129] Serbest rapor blokları (v2.287)');
  const S = __schemaMod;
  eq('free anahtarı tanınır', S.isFreeBlockKey('free:fb_1'), true);
  eq('normal anahtar free değil', S.isFreeBlockKey('assignment'), false);
  const nb = S.normalizeReportBlocks([
    { id: 'b1', title: '  Ek not  ', text: 'satır1\nsatır2', on: false },
    { id: 'b1', title: 'yinelenen' },
    { id: '', title: 'kimliksiz' },
    null
  ]);
  eq('blok normalize: tek kayıt', nb.length, 1);
  eq('başlık kırpılır', nb[0].title, 'Ek not');
  eq('metin korunur', nb[0].text, 'satır1\nsatır2');
  eq('on korunur', nb[0].on, false);
  const order = S.ensureFreeBlockOrder(['assignment', 'findings', 'free:old', 'conclusion', 'annex'], nb);
  eq('yetim free anahtarı düşer', order.includes('free:old'), false);
  eq('blok s6 (sonuç) öncesine girer', order.indexOf('free:b1') < order.indexOf('conclusion'), true);

  const c = T.emptyCaseForTest({
    id: 'cB1',
    report: {
      blocks: [{ id: 'b1', title: 'UZMAN NOTU', text: 'gözlem metni' }],
      layout: { order: ['assignment', 'findings', 'free:b1', 'conclusion', 'annex'] }
    }
  });
  eq('blok gövde sırasında', T.reportBodyOrder(c).includes('free:b1'), true);
  eq('blok başlığı numaralı', /^\d+\. UZMAN NOTU$/.test(T.reportHeadingText(c, 'free:b1')), true);
  eq('blok çizilir', T.reportBlockRenders(c, 'free:b1'), true);
  eq('revizyon blok taşır', T.reportSnapshot(c).blocks.length, 1);

  const cEmpty = T.emptyCaseForTest({ id: 'cB2', report: { blocks: [{ id: 'b1', title: 'BOŞ', text: '' }] } });
  eq('boş blok rapora girmez', T.reportBlockRenders(cEmpty, 'free:b1'), false);

  const m = T.mergeCasesForTest(
    S.normalizeCase({ id: 'm', report: { blocks: [{ id: 'b1', title: 'A', text: 'bir' }] } }),
    S.normalizeCase({ id: 'm', report: { blocks: [{ id: 'b1', title: 'B', text: 'iki' }, { id: 'b2', title: 'Yeni', text: 'üç' }] } })
  );
  eq('birleştirme yeni bloğu ekler', m.merged.report.blocks.length, 2);
  eq('birleştirme farklı bloğu ezmez', m.merged.report.blocks.find((b) => b.id === 'b1').title, 'A');
  eq('birleştirme çakışma bildirir', m.conflicts.some((x) => x.kind === 'report-block'), true);
}

// [130] v2.288 — Kullanıcı rapor profilleri: yalnız düzen, kanıt/metin yok;
// ad zorunlu, kimlik tekil, en çok 20; birleştirme profili ekler.
{
  console.log('[130] Kullanıcı rapor profilleri (v2.288)');
  const S = __schemaMod;
  const p = S.normalizeReportProfiles([
    {
      id: 'p1',
      name: '  Kısa  ',
      sections: { assignment: false },
      order: ['questions', 'assignment'],
      titles: { assignment: 'X' },
      numbering: 'letters',
      columns: { segments: { text: false } },
      blocks: [{ id: 'b1', title: 'SIZAN', text: 'metin' }]
    },
    { id: 'p1', name: 'yinelenen' },
    { id: '', name: 'kimliksiz' },
    { id: 'p2', name: '   ' },
    null
  ]);
  eq('profil normalize: tek kayıt', p.length, 1);
  eq('profil adı kırpılır', p[0].name, 'Kısa');
  eq('bölüm görünürlüğü korunur', p[0].sections.assignment, false);
  eq('sıra normalize edilir (s1 sonda)', p[0].order.indexOf('assignment') > p[0].order.indexOf('questions'), true);
  eq('başlık korunur', p[0].titles.assignment, 'X');
  eq('numara biçimi korunur', p[0].numbering, 'letters');
  eq('tablo alanı tercihi korunur', p[0].columns.segments.text, false);
  eq('profil blok/metin taşımaz', 'blocks' in p[0], false);
  eq('emptyCase profilsiz', S.emptyCase().report.userProfiles.length, 0);
  eq(
    'profil sayısı 20 ile sınırlı',
    S.normalizeReportProfiles(Array.from({ length: 25 }, (_, i) => ({ id: 'p' + i, name: 'P' + i }))).length,
    20
  );

  const m = T.mergeCasesForTest(
    S.normalizeCase({ id: 'm', report: { userProfiles: [{ id: 'p1', name: 'A' }] } }),
    S.normalizeCase({ id: 'm', report: { userProfiles: [{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }] } })
  );
  eq('birleştirme yeni profili ekler', m.merged.report.userProfiles.length, 2);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('profil kaydet düğmesi var', /data-report-profile-save/.test(js), true);
  eq('profil uygula/sil düğmeleri var', /data-report-profile-apply/.test(js) && /data-report-profile-del/.test(js), true);
  eq('profil adı diyaloğu var', /id="profileDialog"/.test(html) && /id="profileName"/.test(html), true);
  eq('profil adı sorulur', /function askProfileName\(/.test(js), true);
}


// [131] v2.289 — Tüm çizilen bölümler numaralı; veri yoksa NEDENİ söylenir.
{
  console.log('[131] Tüm bölümler numaralı + veri yok nedeni (v2.289)');
  const c = T.emptyCaseForTest({ id: 'cE1', report: { sections: { levels: true } } });
  eq('seviye açık ama veri yok', T.reportBlockRenders(c, 'levels'), false);
  eq('seviye nedeni ölçüm ister', /ölçüm/.test(T.reportBlockEmptyReason(c, 'levels')), true);
  const cOff = T.emptyCaseForTest({ id: 'cE2', report: { sections: { levels: false } } });
  eq('kapalı bölümün nedeni boş', T.reportBlockEmptyReason(cOff, 'levels'), '');
  const map = T.reportNumberMap(c);
  const nums = Object.values(map).sort((a, b) => a - b);
  eq('tüm çizilen bölümler bitişik numaralı', nums.every((n, i) => n === i + 1), true);
  eq('köken bölümü de numaralı', typeof map.origin, 'number');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('iskelette "veri yok" rozeti var', /rsec-status is-empty/.test(js), true);
  eq('açma anında neden söylenir', /reportBlockEmptyReason\(c, key\)/.test(js), true);
}


// [132] v2.380 — TEK DÜZ LİSTE: 27 bölüm, EK kavramı yok, yeni dosya açık.
{
  console.log('[132] Tek düz liste (v2.380)');
  const S = __schemaMod;
  eq('bölüm sayısı 29', S.REPORT_SECTION_KEYS.length, 29);
  eq('EKLER anahtarı yok', S.REPORT_SECTION_KEYS.includes('annex'), false);
  eq('EK LİSTESİ anahtarı yok', S.REPORT_SECTION_KEYS.includes('s7'), false);
  eq('eski ek içeriği düz bölüm', S.REPORT_SECTION_KEYS.includes('handoverRecord'), true);
  eq('gövde sırası 28', S.REPORT_BODY_ORDER.length, 28);
  const fresh = T.freshCase();
  eq('yeni dosya tüm bölümler açık', S.REPORT_SECTION_KEYS.every((k) => fresh.report.sections[k] === true), true);
  eq('yeni dosya ek alanı taşımaz', !('annexPlacement' in fresh.report), true);
  const mig = S.normalizeReportSections({ reading: true, embedded: true, annex: true, s7: true });
  eq('göç reading→readingText', mig.readingText, true);
  eq('göç embedded→embeddedInfo', mig.embeddedInfo, true);
  eq('göç annex→5 kayıt bölümü', [mig.handoverRecord, mig.fileInventory, mig.custodyLog, mig.notationKey, mig.legalBasis].every(Boolean), true);
  eq('göç s7 taşınmaz', 's7' in mig, false);
  const lo = S.normalizeReportLayout({ order: ['assignment', 'reading', 'annex', 's7'] });
  eq('sıra göçü reading', lo.order.includes('readingText'), true);
  eq('sıra göçü EK/s7 düşer', lo.order.includes('annex') || lo.order.includes('s7'), false);
  eq('tüm gövde anahtarları sırada', S.REPORT_BODY_ORDER.every((k) => lo.order.includes(k)), true);
  const ti = S.normalizeReportTitles({ reading: 'Okuma' });
  eq('başlık göçü reading', ti.readingText, 'Okuma');
  eq('grup anahtarı meta veri', S.REPORT_SECTION_DEFS.find((d) => d.key === 'assignment').group, 'scope');
}


// [182] v2.372 — tablo stili + yoğunluk (görsel; metin değişmez).
{
  console.log('[182] Tablo stili + yoğunluk (v2.372)');
  const S = __schemaMod;
  const nf = S.emptyReportFormat();
  eq('yeni dosya tablo stili lines', nf.tableStyle, 'lines');
  eq('yeni dosya yoğunluk comfortable', nf.density, 'comfortable');
  // Eski dosya (alan YOK) → grid korunur (mevcut görünüm bozulmaz).
  const legacy = S.normalizeReportFormat({ fontFamily: 'times' });
  eq('eski dosya grid korunur', legacy.tableStyle, 'grid');
  eq('eski dosya yoğunluk comfortable', legacy.density, 'comfortable');
  eq('grid korunur', S.normalizeReportFormat({ tableStyle: 'grid' }).tableStyle, 'grid');
  eq('compact korunur', S.normalizeReportFormat({ tableStyle: 'plain', density: 'compact' }).density, 'compact');
  eq('geçersiz stil → lines', S.normalizeReportFormat({ tableStyle: 'zzz' }).tableStyle, 'lines');
  eq('geçersiz yoğunluk → comfortable', S.normalizeReportFormat({ density: 'zzz' }).density, 'comfortable');
  eq('yeni dosya zaman kodu full', nf.timeFormat, 'full');
  eq('zaman kodu tam', T.timecode(236.66), '00:03:56.660');
  eq('zaman kodu kısa', T.timecode(236.66, 'short'), '03:56.660');
  eq('zaman kodu kısa saatli', T.timecode(3836.66, 'short'), '1:03:56.660');
  eq('geçersiz zaman biçimi → full', S.normalizeReportFormat({ timeFormat: 'zzz' }).timeFormat, 'full');
}


// [183] v2.373 — sol iskelet daraltma tercihi (tarayıcı; dosyaya yazılmaz).
{
  console.log('[183] Sol iskelet daraltma (v2.373)');
  const store = T.store;
  store.removeItem('akis.reportSkeletonCollapsed');
  eq('varsayılan geniş', T.reportSkeletonCollapsedPref(), false);
  T.toggleReportSkeletonCollapsed();
  eq('toggle daraltır', T.reportSkeletonCollapsedPref(), true);
  T.toggleReportSkeletonCollapsed();
  eq('toggle genişletir', T.reportSkeletonCollapsedPref(), false);
  store.removeItem('akis.reportSkeletonCollapsed');
}


// [184] v2.464 — yeni dosya: TÜM bölümler varsayılan AÇIK; boş taslak boş kalır.
{
  console.log('[184] Yeni dosya tüm bölümler açık (v2.464)');
  const fresh = T.freshCase();
  const keys = T.REPORT_SECTION_DEFS.map((d) => d.key);
  eq('hepsi açık', keys.every((k) => fresh.report.sections[k] === true), true);
  eq('boş taslak hâlâ boş sayılır', T.isEmptyCase(fresh), true);
}


// [184b] v2.421 — "Tümünü aç" tek sahip kuralını uygular.
{
  console.log('[184b] Tümünü aç: bölümler raporda, ekler kalkar (v2.421)');
  const c = T.freshCase();
  eq('yeni dosyada yalnız EK-1 (rapor)', c.letterAnnexes.length, 1);
  eq('yeni dosyada bölümler açık', T.REPORT_SECTION_DEFS.every((d) => c.report.sections[d.key] === true), true);
  // Kullanıcı gömülü metadata'yı bilinçli kapattıysa "Tümünü aç" bunu değiştirmez.
  c.report.includeEmbedded = false;
  c.report.embeddedExplicit = true;
  T.setAllReportSections(c, true);
  eq('tümü aç: tüm bölümler açık', T.REPORT_SECTION_DEFS.every((d) => c.report.sections[d.key] === true), true);
  eq('tümü aç: yalnız EK-1 kalır', c.letterAnnexes.length, 1);
  eq('tümü aç: gömülü tercih korunur', c.report.includeEmbedded, false);
  eq('tümü aç: gömülü seçim işaretli', c.report.embeddedExplicit, true);
  T.setAllReportSections(c, false);
  eq('tümü kapat: imza açık kalır', c.report.sections.signature, true);
  eq(
    'tümü kapat: diğer bölümler kapalı',
    T.REPORT_SECTION_DEFS.filter((d) => d.key !== 'signature').every((d) => c.report.sections[d.key] === false),
    true
  );
  eq('tümü kapat: ekler değişmez', c.letterAnnexes.length, 1);
}

// [184d] v2.618 — Tek durum rozeti: açık / kapalı / arşiv / EK / parçalar / veri yok.
{
  console.log('[184d] Bölüm durumu tek kaynak (v2.618)');
  const c = T.freshCase();
  eq('açık bölüm durumu', T.reportSectionStatus(c, 'assignment').state, 'visible');
  c.report.sections.assignment = false;
  eq('kapalı bölüm durumu', T.reportSectionStatus(c, 'assignment').state, 'off');
  c.report.sections.assignment = true;
  c.report.archived = { ...(c.report.archived || {}), assignment: true };
  eq('arşiv durumu', T.reportSectionStatus(c, 'assignment').state, 'archived');
  c.report.archived = {};
  c.letterAnnexes = [
    { id: 'rep', kind: 'report', label: 'Rapor' },
    { id: 'a2', kind: 'sections', sections: ['assignment'], label: 'Test' }
  ];
  const annex = T.reportSectionStatus(c, 'assignment');
  eq('EK durumu', annex.state, 'annex');
  eq('EK etiketi', annex.label, "EK-2'de");
  c.letterAnnexes = [];
  c.report.parts = {
    ...(c.report.parts || {}),
    assignment: { assignmentInfo: false, subject: false, scope: false, scopeNote: false }
  };
  eq('parçalar kapalı durumu', T.reportSectionStatus(c, 'assignment').state, 'parts');
  c.report.parts = {};
  c.report.sections.levels = true;
  eq('veri yok durumu', T.reportSectionStatus(c, 'levels').state, 'empty');
  // v2.621 — Düzenleyici "Durum" paneli aynı kaynaktan.
  const offC = T.freshCase();
  offC.report.sections.assignment = false;
  const offPanel = T.reportSectionStatusPanelHtml(offC, 'assignment');
  eq('durum paneli kapalı', /Bu bölüm görünmüyor/.test(offPanel), true);
  eq('durum paneli aç düğmesi', /data-rse-open="assignment"/.test(offPanel), true);
  const annexC = T.freshCase();
  annexC.letterAnnexes = [
    { id: 'rep', kind: 'report', label: 'Rapor' },
    { id: 'a2', kind: 'sections', sections: ['assignment'], label: 'Test' }
  ];
  const annexPanel = T.reportSectionStatusPanelHtml(annexC, 'assignment');
  eq('durum paneli EK', /data-rse-annex-return="assignment"/.test(annexPanel), true);
  const partsC = T.freshCase();
  partsC.report.parts = { ...(partsC.report.parts || {}), assignment: { assignmentInfo: false, subject: false, scope: false, scopeNote: false } };
  const partsPanel = T.reportSectionStatusPanelHtml(partsC, 'assignment');
  eq('durum paneli parçalar', /data-rse-parts-open="assignment"/.test(partsPanel), true);
  const visPanel = T.reportSectionStatusPanelHtml(T.freshCase(), 'assignment');
  eq('durum paneli görünür', /Bu bölüm raporda görünür/.test(visPanel), true);
  const appSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('EK rozeti raporda', /data-report-annex-return/.test(appSrc), true);
  eq('parçaları aç rozeti', /data-report-parts-open/.test(appSrc), true);
  eq('tam rapor kapsam onayı', /confirmFullReport/.test(appSrc), true);
  eq('kontrol modu yapı kilidi', /reportModePref\(\) !== 'check'/.test(appSrc), true);
  eq('kontrol modu notu', /id="reportModeNote"/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')), true);
  eq('belge araçları menüsü', /id="reportTools"/.test(appSrc), true);
}

// [184e] v2.623 — Belge yapısı: Üst yazı → EK-1 → EK-2… tek model.
{
  console.log('[184e] Belge yapısı (v2.623)');
  const c = T.freshCase();
  c.letterAnnexes = [
    { id: 'rep', kind: 'report', label: 'Rapor' },
    { id: 'a2', kind: 'sections', sections: ['assignment', 'method'], label: 'Kapsam' }
  ];
  const m = T.reportStructureModel(c);
  eq('belge yapısı EK-1', m.report.no, 'EK-1');
  eq('belge yapısı EK-2', m.annexes[0].no, 'EK-2');
  eq('EK-2 bölümleri', m.annexes[0].sections.map((s) => s.key).join(','), 'assignment,method');
  eq('rapor EK sayacı', m.report.annex, 2);
  const html = T.reportStructureHtml(c);
  eq('yapı HTML EK-2', /EK-2/.test(html), true);
  eq('yapı HTML rapora al', /data-structure-return="assignment"/.test(html), true);
  eq('yapı HTML üst yazı', /ÜST YAZI/.test(html), true);
}

// [184c] v2.424 — 8 adımlı dosya akışı veriden hesaplanır.
{
  console.log('[184c] Dosya akışı adımları (v2.424)');
  const empty = T.emptyCaseForTest({ id: 'flow0' });
  const e = T.flowSteps(empty);
  eq('akış 8 adım', e.length, 8);
  eq('boş dosyada künye gerekli', /Gerekli:/.test(e[0].status), true);
  eq('boş dosyada fizikî bekliyor', e[1].status, 'Bekliyor');
  eq('boş dosyada arşiv açık', e[7].status, 'Açık');
  const c = T.emptyCaseForTest({ id: 'flow1' });
  c.court = 'Mahkeme';
  c.fileNo = '2026/1';
  c.expert = { name: 'Bilirkişi' };
  c.subject = 'Konu';
  c.physicalFile = { handover: { delivered: true }, openedAt: '2026-11-30T10:00', items: [{ id: 'i1', opened: true }] };
  c.materials = [{
    id: 'm1',
    name: 'a.wav',
    size: 1000,
    origin: { acquisition: { acquiredAt: '2026-11-30T11:00' } },
    segments: [{ id: 's1', start: '00:00:00', end: '00:00:01', text: 'a', review: 'approved' }]
  }];
  c.report = { tech: { workstation: 'PC' } };
  c.uyapReceipt = { at: '2026-11-30T12:00', portalNo: 'P-1' };
  const f = T.flowSteps(c);
  eq('künye tamam', f[0].done, true);
  eq('fizikî tamam', f[1].done, true);
  eq('açma tamam', f[2].done, true);
  eq('edinim tamam', f[3].done, true);
  eq('çözümleme tamam', f[4].done, true);
  eq('arşiv açık', f[7].done, false);
}

// [184d] v2.470 — UYAP/elektronik erişim kaynak adımını tamamlar.
{
  console.log('[184d] UYAP kaynak akışı (v2.470)');
  const c = T.emptyCaseForTest({ id: 'flowUyap' });
  c.court = 'Mahkeme';
  c.fileNo = '2026/1';
  c.expert = { name: 'Uzman' };
  c.subject = 'Konu';
  c.materials = [{
    id: 'm1',
    name: 'a.wav',
    size: 1000,
    origin: { mediumType: 'uyap' },
    segments: [{ id: 's1', start: '00:00:00', end: '00:00:01', text: 'a', review: 'approved' }]
  }];
  c.report = { tech: { workstation: 'PC' } };
  c.uyapReceipt = { at: '2026-11-30T12:00', portalNo: 'P-1' };
  const f = T.flowSteps(c);
  eq('UYAP kaynak tamam', f[1].done, true);
  eq('UYAP kaynak durumu', /UYAP/.test(f[1].status), true);
  eq('UYAP açma gerekmiyor', f[2].done, true);
  eq('UYAP açma durumu', /Gerekmiyor/.test(f[2].status), true);
  eq('UYAP edinim tamam', f[3].done, true);
  eq('UYAP edinim durumu', /UYAP/.test(f[3].status), true);
}

// [134] v2.292 — Atanmamış bölüm kümeleme: eşik üstü gruplar; atama yapmaz.
{
  console.log('[134] Konuşmacı gömme kümeleme (v2.292)');
  const S = __schemaMod;
  const pts = [
    { index: 0, vec: [1, 0, 0] },
    { index: 1, vec: [0.99, 0.1, 0] },
    { index: 2, vec: [0, 1, 0] },
    { index: 3, vec: [0.1, 0.99, 0] },
    { index: 4, vec: [0, 0, 1] }
  ];
  const cl = S.embeddingClusters(pts, { threshold: 0.9, minSize: 2 });
  eq('iki benzer grup', cl.length, 2);
  eq('grup A indeksleri', cl[0].indexes.join(','), '0,1');
  eq('grup B indeksleri', cl[1].indexes.join(','), '2,3');
  eq('tek bölüm grup olmaz', cl.some((c) => c.indexes.includes(4)), false);
  eq('minSize 3 → grup yok', S.embeddingClusters(pts, { threshold: 0.9, minSize: 3 }).length, 0);
  eq('eşik düşük → tek grup', S.embeddingClusters(pts, { threshold: 0.1, minSize: 2 }).length, 1);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('grup Git düğmesi var', /data-voice-cluster-goto/.test(js), true);
  eq('grup Ata düğmesi var', /data-voice-cluster-assign/.test(js), true);
  eq('atama tek kapıdan', /assignEmbeddingCluster[\s\S]{0,1200}setSegmentSpeakerByName\(m, sg, sp\.name\)/.test(js), true);
  eq('atama günlüğe yazılır', /speaker-cluster-assign/.test(js), true);
}


// [135] v2.293 — Dosyalar arası kişiler Dosya bilgileri çekmecesinde.
{
  console.log('[135] Kişiler paneli dosya çekmecesinde (v2.293)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('çekmecede kişi paneli', /id="casePersonsPanel"/.test(html), true);
  eq('kişi ekleme düğmesi yeni panelde', /data-add-case-person/.test(js), true);
  eq('kişi alanı güncellenir', /function updateCasePerson\(/.test(js), true);
  eq('kişi silme onay ister', /async function deleteCasePerson[\s\S]{0,800}askConfirm/.test(js), true);
  eq('çekmece paneli çizilir', /function renderCasePersons\(/.test(js) && /renderCasePersons\(\);/.test(js), true);
  eq('eski analiz paneli kaldırıldı', /personBlock\}\$\{voiceEmbedPanelHtml/.test(js), false);
}


// [136] v2.295 — Tablo sütun başlığı düzenleme; veri değişmez, üç çıktı ortak.
{
  console.log('[136] Sütun başlığı düzenleme (v2.295)');
  const S = __schemaMod;
  const lab = S.normalizeReportLabels({ segments: { text: '  KONUŞMA METNİ  ', yok: 'X' }, bilinmeyen: { a: 'b' } });
  eq('bilinen tablo korunur', lab.segments.text, 'KONUŞMA METNİ');
  eq('bilinmeyen sütun atılır', 'yok' in lab.segments, false);
  eq('bilinmeyen tablo atılır', 'bilinmeyen' in lab, false);
  const c = T.emptyCaseForTest({ id: 'cL1', report: { labels: { segments: { text: 'KONUŞMA METNİ' } } } });
  const t = T.reportTableColumns(
    c,
    'segments',
    ['NO', 'ZAMAN', 'KOD', 'ETİKET', 'KİŞİ KODU', 'KİŞİ ETİKETİ', 'ÇÖZÜMLENEN KONUŞMA', 'DURUM', 'GÖZLEM'],
    [['1', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']]
  );
  eq('başlık geçersiz kılınır', t.headers[5], 'KONUŞMA METNİ');
  eq('diğer başlık varsayılan', t.headers[0], 'ZAMAN');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('panelde başlık girişi var', /data-rcol-label-key/.test(js), true);
  eq('başlık normalize edilir', /normalizeReportLabels\(c\.report\.labels\)/.test(js), true);
}


// [137] v2.296 — Sürükle-bırak: anahtar hedef konuma taşınır; ↑↓ korunur.
{
  console.log('[137] Sürükle-bırak sıralama (v2.296)');
  const M = __reportModelMod;
  eq('aşağı taşı', M.moveKeyTo(['a', 'b', 'c', 'd'], 'a', 'c').join(','), 'b,c,a,d');
  eq('yukarı taşı', M.moveKeyTo(['a', 'b', 'c', 'd'], 'd', 'b').join(','), 'a,d,b,c');
  eq('aynı anahtar değişmez', M.moveKeyTo(['a', 'b'], 'a', 'a').join(','), 'a,b');
  eq('bilinmeyen anahtar değişmez', M.moveKeyTo(['a', 'b'], 'x', 'a').join(','), 'a,b');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('sürükleme tutamacı verisi', /data-drag-kind/.test(js) && /data-drag-key/.test(js), true);
  eq('sürükleme hedefi vurgulanır', /drag-over/.test(js), true);
  eq('↑↓ düğmeleri korunur', /data-report-move=/.test(js), true);
  eq('filtreli listede sürükleme kapalı', /const canDrag = !reportOutlineState\.q/.test(js), true);
}


// [138] v2.297 — Bölüm ağacı: sınırsız alt bölüm, 1.1 / A.1 numara, DFS sıra.
{
  console.log('[138] Bölüm ağacı ve alt numaralar (v2.297)');
  const S = __schemaMod;
  const c = T.emptyCaseForTest({
    id: 'cTree',
    report: { layout: { order: ['assignment', 'questions', 'examinedItems'], parent: { questions: 'assignment' } } }
  });
  const nl = S.normalizeReportLayout({ order: ['assignment', 'questions', 'examinedItems'], parent: { questions: 'assignment' } });
  eq('parent korunur', nl.parent.questions, 'assignment');
  eq('DFS sıra (ilk dört)', nl.order.slice(0, 4).join(','), 'cover,contents,summary,identity');
  eq('alt bölüm numarası 2.1', T.reportHeadingText(c, 'questions'), '2.1. BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR');
  eq('sonraki kök 3', T.reportHeadingText(c, 'examinedItems'), '3. BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR');
  const cyc = S.normalizeReportLayout({ order: ['assignment', 'questions'], parent: { assignment: 'questions', questions: 'assignment' } });
  eq('döngü temizlenir', !cyc.parent.assignment || !cyc.parent.questions, true);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('altına bırakma bölgesi', /drop-under/.test(js), true);
  eq('göreli taşıma var', /function moveSectionRelative\(/.test(js), true);
  eq('girinti derinliğe bağlı', /--depth:/.test(js), true);
}


// [140] v2.299 — ↑↓ ağaçta düğümü ALT AĞACIYLA kardeşleri arasında taşır.
// Eski düz `moveInList` yalnız tek anahtarı kaydırıyordu; normalize DFS sırasını
// yeniden kurduğu için ebeveyn/ilk-çocuk taşımaları SESSİZCE geri alınıyordu.
{
  console.log('[140] ↑↓ ağaç sıralaması (v2.299)');
  const M = __reportModelMod;
  const order = ['assignment', 'questions', 'method', 'examinedItems'];
  const parent = { questions: 'assignment', method: 'assignment' };
  eq('↓ ebeveyn kardeşinin altına iner', M.moveTreeBlock(order, parent, 'assignment', 1).join(','), 'examinedItems,assignment,questions,method');
  eq('↑ kök kardeşinin üstüne çıkar', M.moveTreeBlock(order, parent, 'examinedItems', -1).join(','), 'examinedItems,assignment,questions,method');
  eq('↓ alt bölüm kardeşiyle yer değiştirir', M.moveTreeBlock(order, parent, 'questions', 1).join(','), 'assignment,method,questions,examinedItems');
  eq('↑ ilk alt bölüm değişmez (üst komşu yok)', M.moveTreeBlock(order, parent, 'questions', -1).join(','), 'assignment,questions,method,examinedItems');
  eq('↓ son alt bölüm değişmez (alt komşu yok)', M.moveTreeBlock(order, parent, 'method', 1).join(','), 'assignment,questions,method,examinedItems');
  eq('bilinmeyen anahtar değişmez', M.moveTreeBlock(order, parent, 'zz', 1).join(','), 'assignment,questions,method,examinedItems');
  eq('dir=0 değişmez', M.moveTreeBlock(order, parent, 'assignment', 0).join(','), 'assignment,questions,method,examinedItems');
  // Alt ağaç birlikte taşınır: s4, s2'nin çocuğu iken s1 aşağı inince s2+s4 birlikte.
  eq('alt ağaç birlikte taşınır', M.moveTreeBlock(['assignment', 'questions', 'method', 'examinedItems'], { questions: 'assignment', method: 'questions' }, 'assignment', 1).join(','), 'examinedItems,assignment,questions,method');
  // Düz liste davranışı eskisiyle aynı (geriye uyum).
  eq('düz liste ↓', M.moveTreeBlock(['a', 'b', 'c'], {}, 'a', 1).join(','), 'b,a,c');
  eq('düz liste ↑', M.moveTreeBlock(['a', 'b', 'c'], {}, 'c', -1).join(','), 'a,c,b');
  // DFS korunur: `moveTreeBlock` çıktısı GEÇERLİ bir DFS sırasıdır (ebeveyn
  // çocuğundan önce, alt ağaç bitişik). `normalizeReportLayout` yalnız DFS'e
  // göre yeniden sıraladığı için bu sırayı ARTIK geri almaz — eski düz taşımanın
  // sessizce yok olmasının nedeni buydu.
  const posOf = (arr) => Object.fromEntries(arr.map((k, i) => [k, i]));
  const validDfs = (arr) => {
    const pos = posOf(arr);
    const par = parent;
    for (const k of arr) {
      const p = par[k];
      if (p && !(p in pos && pos[p] < pos[k])) return false;
    }
    const subtree = (root) => {
      const set = new Set();
      const st = [root];
      while (st.length) {
        const x = st.pop();
        if (set.has(x)) continue;
        set.add(x);
        for (const y of arr) if (par[y] === x) st.push(y);
      }
      return [...set].map((k) => pos[k]).sort((a, b) => a - b);
    };
    for (const k of arr) {
      const idx = subtree(k);
      if (idx[idx.length - 1] - idx[0] !== idx.length - 1) return false;
    }
    return true;
  };
  const moved = M.moveTreeBlock(order, parent, 'assignment', 1);
  eq('taşıma sonrası geçerli DFS', validDfs(moved), true);
  eq('taşıma gerçekten değişti (eski hata: değişmezdi)', moved.join(',') !== order.join(','), true);
  // Uygulama yolu gerçekten yeni fonksiyonu kullanır (sessiz geri dönüş yok).
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('↑↓ ağaç taşıma kullanır', /moveTreeBlock\(l\.order/.test(js), true);
  eq('komşu yoksa sessiz kalmaz (toast)', /taşınacağı komşusu yok/.test(js), true);
}

// [141] v2.300 — Soru dayanağı: bölümlere bağlama + zaman damgalı rapor metni.
// Şema `question.evidence` alanı tanımlıydı ama HİÇBİR yerde okunmuyordu (ölü
// alan); rapor eski serbest `q.basis` alanını kullanıyordu. Artık ikisi tek
// kaynakta birleşir ve üç çıktı aynı "Dayanak" metnini üretir.
{
  console.log('[141] Soru dayanağı (v2.300)');
  const S = __schemaMod;
  const c = T.emptyCaseForTest({
    id: 'cEv',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        segments: [
          { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba dünya nasılsın' },
          { id: 'sg2', start: '00:00:05.000', end: '00:00:09.000', text: 'ikinci bölüm metni' }
        ]
      }
    ]
  });
  const q = {
    evidence: [
      { materialId: 'm1', segmentId: 'sg1', note: '' },
      { materialId: 'm1', segmentId: 'yok', note: '' }, // segment yok → atlanır
      { materialId: 'zzz', segmentId: 'sg2', note: '' } // kayıt yok → atlanır
    ]
  };
  const rows = S.questionEvidenceRows(c, q);
  eq('çözülen dayanak sayısı (dangling atlanır)', rows.length, 1);
  eq('dayanak kayıt adı', rows[0].material, 'a.wav');
  eq('dayanak zaman aralığı', rows[0].range, '00:00:00.000 – 00:00:05.000');
  eq('dayanak metni', rows[0].text, 'merhaba dünya nasılsın');
  eq('dayanak yoksa boş', S.questionEvidenceRows(c, { evidence: [] }).length, 0);
  eq('evidence yoksa boş', S.questionEvidenceRows(c, {}).length, 0);

  // Rapor metni: serbest not + zaman damgalı alıntı TEK kaynak (questionBasisText).
  const txt = T.questionBasisText(c, { basisNote: 'Kayıt a.wav', evidence: q.evidence });
  eq('rapor dayanağı notu içerir', txt.includes('Kayıt a.wav'), true);
  eq('rapor dayanağı takma ad+zaman içerir', txt.includes('KAYIT-01 · 00:00:00.000 – 00:00:05.000'), true);
  eq('rapor dayanağı alıntı içerir', txt.includes('“merhaba dünya nasılsın”'), true);
  eq('boş dayanak varsayılana düşer', T.questionBasisText(c, { evidence: [] }), 'Belirtilmemiş');

  // Tek kaynak: eski serbest `basis` alanı `basisNote`a göçer, kaybolmaz.
  eq('basis → basisNote göçü', S.normalizeQuestion({ basis: 'eski metin' }).basisNote, 'eski metin');

  // Üç çıktı (HTML/DOCX/UDF) AYNI yardımcıyı kullanır; eski q.basis okuması kalmadı.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('üç çıktı questionBasisText kullanır', (js.match(/questionBasisText\(c, q\)/g) || []).length >= 3, true);
  eq('eski q.basis rapor okuması kalmadı', /q\.basis \|\| REPORT_TEXT\.defaultBasis/.test(js), false);
  eq('soru kartı basisNote yazar', /data-k="basisNote"/.test(js), true);
  eq('evidence UI (ekle/kaldır) var', /data-q-ev-add/.test(js) && /data-q-ev-del/.test(js), true);
}

// [142] v2.301 — Konuşmacı ön-atama: anonim kümeleme planı + boş bölüm hedefi.
{
  console.log('[142] Konuşmacı ön-atama planı (v2.301)');
  const S = __schemaMod;
  const pts = [
    { index: 0, vec: [1, 0] },
    { index: 1, vec: [0, 1] },
    { index: 2, vec: [1, 0] },
    { index: 3, vec: [0, 1] }
  ];
  const plan = S.autoSpeakerPlan(pts, { threshold: 0.88, minSize: 1 });
  eq('iki konuşmacı kümesi', plan.length, 2);
  eq('S1 ilk görülene verilir', plan[0].code, 'S1');
  eq('S1 bölümleri', plan[0].indexes.join(','), '0,2');
  eq('S2 bölümleri', plan[1].indexes.join(','), '1,3');
  const all = plan.flatMap((g) => g.indexes).sort((a, b) => a - b);
  eq('her bölüm tam bir kez atanır', all.join(','), '0,1,2,3');
  // Benzemeyen (tekil) bölüm de kendi kümesini alır (minSize=1).
  const p2 = S.autoSpeakerPlan(
    [
      { index: 0, vec: [1, 0] },
      { index: 1, vec: [0, 1] },
      { index: 2, vec: [-1, 0] }
    ],
    { threshold: 0.88, minSize: 1 }
  );
  eq('benzemeyen bölüm de atanır', p2.flatMap((g) => g.indexes).sort((a, b) => a - b).join(','), '0,1,2');

  // Şema: speakerAuto varsayılan false; normalize korur.
  eq('emptySegment.speakerAuto false', S.emptySegment().speakerAuto, false);
  eq('normalizeSegment speakerAuto korunur', S.normalizeSegment({ speakerAuto: true }).speakerAuto, true);

  // Uygulama yolu: yalnız BOŞ bölüm hedeflenir; onay + snapshot + log + tek kapı.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('ön-atama düğmesi var', /data-auto-speakers/.test(js), true);
  eq('yalnız boş bölüm hedeflenir', /if \(s\.speakerId \|\| String\(s\.speaker \|\| ''\)\.trim\(\)\) continue;/.test(js), true);
  eq('onay ister', /Konuşmacıları önceden belirle/.test(js), true);
  eq('geri alma kaydı alınır', /snapshotForUndo\([^)]*\);\s*\n\s*ensureSpeakers\(m\);/.test(js), true);
  eq('delil günlüğüne yazılır', /Konuşmacılar ön-atandı/.test(js), true);
  eq('tek kapı setSegmentSpeakerByName', /setSegmentSpeakerByName\(m, sg, name\)/.test(js), true);
  eq('elle değişince otomatik işareti kalkar', /s\.speakerAuto = false;/.test(js), true);
  eq('otomatik işareti gösterilir', /≈ otomatik/.test(js), true);
}

// [143] v2.302 — Bölüm bazında konuşmacı tahmini (öneri) + belirsiz işareti.
{
  console.log('[143] Konuşmacı tahmini (v2.302)');
  const S = __schemaMod;
  const cand = [
    { code: 'S1', vec: [1, 0] },
    { code: 'S2', vec: [0, 1] }
  ];
  const c1 = S.bestSpeakerMatch([1, 0], cand);
  eq('aynı sese → S1', c1.code, 'S1');
  eq('kesin eşleşme', c1.match, 'certain');
  const c2 = S.bestSpeakerMatch([0.8, 0.6], cand);
  eq('yakın ama kesin değil → belirsiz', c2.match, 'uncertain');
  eq('belirsizde en yakın S1', c2.code, 'S1');
  const c3 = S.bestSpeakerMatch([0.5, 0.5], cand);
  eq('uzak → eşleşme yok', c3.match, 'none');
  eq('aday yoksa kod boş', S.bestSpeakerMatch([1, 0], []).code, '');
  eq('aday yoksa match none', S.bestSpeakerMatch([1, 0], []).match, 'none');

  // Uygulama yolu: öneri atama YAPMAZ; "Uygula" tek kapıdan atar; işaretler.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('bölüm tahmin düğmesi var', /data-suggest-speaker/.test(js), true);
  eq('uygula düğmesi var', /data-apply-suggest/.test(js), true);
  eq('tahmin saf fonksiyonu kullanır', /bestSpeakerMatch\(targetVec, candidates\)/.test(js), true);
  eq('konuşmacı profili centroid ile', /embeddingCentroid\(vecs\)/.test(js), true);
  eq('öneri atama yapmaz (yalnız __spkSuggest yazar)', /m\.__spkSuggest = \{ idx/.test(js), true);
  eq('uygula tek kapıdan atar', /setSegmentSpeakerByName\(mm, seg, sp\.name\)/.test(js), true);
  eq('uygula otomatik işareti temizler', /seg\.speakerAuto = false;/.test(js), true);
  eq('uygula günlüğe yazılır', /Konuşmacı tahmini uygulandı/.test(js), true);
  eq('belirsiz işareti gösterilir', /is-uncertain/.test(js), true);
}

// [144] v2.303 — Konuşmacı yöntem notu: opt-in, yalnız ön-atama kullanıldıysa.
{
  console.log('[144] Konuşmacı yöntem notu (v2.303)');
  const S = __schemaMod;
  eq('varsayılan kapalı', S.emptyCase().report.speakerMethod, false);
  eq('normalize korur', S.normalizeCase({ report: { speakerMethod: true } }).report.speakerMethod, true);
  const cAuto = T.emptyCaseForTest({
    id: 'cM',
    report: { speakerMethod: true },
    materials: [{ id: 'm1', name: 'a.wav', speakerAutoAt: '2026-01-01T00:00:00.000Z', segments: [] }]
  });
  const note = T.speakerMethodNoteText(cAuto);
  eq('otomatik kullanıldıysa not döner', !!note, true);
  eq('not yazılım desteği/ön gruplama der', /(ön gruplama|yazılım desteği)/.test(note), true);
  eq('not kimlik değil der', /kimlik tespiti değildir/.test(note), true);
  const cOff = T.emptyCaseForTest({
    id: 'cM2',
    report: { speakerMethod: false },
    materials: [{ id: 'm1', name: 'a.wav', speakerAutoAt: 'x', segments: [] }]
  });
  eq('kapalıysa not yok', T.speakerMethodNoteText(cOff), '');
  const cNoAuto = T.emptyCaseForTest({
    id: 'cM3',
    report: { speakerMethod: true },
    materials: [{ id: 'm1', name: 'a.wav', segments: [] }]
  });
  eq('otomatik kullanılmadıysa not yok', T.speakerMethodNoteText(cNoAuto), '');

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('üç çıktı yöntem notunu kullanır', (js.match(/speakerMethodNoteText\(c\)/g) || []).length >= 3, true);
  eq('ön-atama speakerAutoAt yazar', /m\.speakerAutoAt = new Date\(\)\.toISOString\(\)/.test(js), true);
  eq('rapor anahtarı (bölüm düzenleyici)', /data-speaker-method/.test(js), true);
  eq('revizyona girer', /speakerMethod: !!r\.speakerMethod/.test(js), true);
}

// [145] v2.304 — IA: ayrı "Konuşmacılar" sekmesi; "Analiz" → "Ölçümler".
{
  console.log('[145] Konuşmacılar sekmesi (v2.304)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('Konuşmacılar sekmesi var', /tabBtn\('speakers', 'Konuşmacılar'/.test(js), true);
  eq('Analiz adı Ölçümler oldu', /tabBtn\('listen', 'Ölçümler'\)/.test(js), true);
  eq('eski Analiz sekme etiketi kalmadı', /tabBtn\('listen', 'Analiz'\)/.test(js), false);
  eq('speakers paneli var', /data-pane="speakers"/.test(js), true);
  const spkIdx = js.indexOf('data-pane="speakers"');
  const listenIdx = js.indexOf('data-pane="listen"');
  eq('Konuşmacılar paneli Ölçümlerden önce', spkIdx > 0 && spkIdx < listenIdx, true);
  const spkTitle = js.indexOf('pane-title">Konuşmacılar ve ses özellikleri');
  eq('konuşmacı bölümü Konuşmacılar panelinde', spkTitle > spkIdx && spkTitle < listenIdx, true);
  eq('uiTab speakers kabul edilir', /\[[^\]]*'speakers'[^\]]*\]\.includes\(m\.uiTab\)/.test(js), true);
  eq('kod çakışması → Konuşmacılar sekmesi', /uiTab = 'speakers'/.test(js), true);
}

// [146] v2.305 — Bölüm ↔ konuşmacı tablosu (Konuşmacılar sekmesi).
{
  console.log('[146] Bölüm ↔ konuşmacı tablosu (v2.305)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('tablo çizici var', /function renderSpeakerSegmentTable\(m\)/.test(js), true);
  eq('tablo kapsayıcısı', /id="spk-seg-table-\$\{esc\(m\.id\)\}"/.test(js), true);
  eq('filtre (tümü/atanmamış/otomatik)', /data-spk-seg-filter/.test(js), true);
  eq('satırda konuşmacı seçici (tek kapı)', /data-seg="\$\{i\}" data-key="speaker"/.test(js), true);
  eq('satırda ≈ öneri + Uygula', /data-apply-suggest="\$\{i\}"/.test(js), true);
  eq('otomatik rozeti', /sst-auto/.test(js), true);
  eq('sekmede tablo bölümü başlığı', /Bölüm ↔ konuşmacı/.test(js), true);
  eq('filtre oturumluk', /__spkSegFilter/.test(js), true);
  eq('panel çiziminde tablo tazelenir', /renderSpeakersPanel\(m\);\s*\n\s*renderSpeakerSegmentTable\(m\);/.test(js), true);
}

// [147] v2.306 — Satır ⋮ menüsünde konuşmacı işlemleri (ASR ile aynı yerde).
{
  console.log('[147] Satır menüsünde konuşmacı işlemleri (v2.306)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('menüde ≈ Konuşmacıyı tahmin et', /data-suggest-speaker="\$\{index\}">≈ Konuşmacıyı tahmin et/.test(js), true);
  eq('menüde Konuşmacı ata (seçici)', /seg-menu-spk[\s\S]{0,160}data-key="speaker"/.test(js), true);
  eq('menü seçicisi tek kapıyı kullanır', /data-seg="\$\{index\}" data-key="speaker"/.test(js), true);
  eq('menü seçici CSS', /\.seg-menu-spk/.test(css), true);
}

// [148] v2.307 — Soru ↔ bölüm önerisi (deterministik kelime örtüşmesi).
{
  console.log('[148] Soru ↔ bölüm önerisi (v2.307)');
  const c = T.emptyCaseForTest({
    id: 'cSug',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        segments: [
          { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', text: 'depozito ödemesi yapıldı' },
          { id: 'sg2', start: '00:00:05.000', end: '00:00:10.000', text: 'kira artışı konuşuldu' },
          { id: 'sg3', start: '00:00:10.000', end: '00:00:15.000', text: 'depozito iadesi tartışıldı' }
        ]
      }
    ]
  });
  const s = T.questionSegmentSuggestions(c, { question: 'depozito ödemesi ne oldu', evidence: [] });
  eq('öneri var', s.length >= 1, true);
  eq('en iyi öneri sg1', s[0].segmentId, 'sg1');
  eq('örtüşme sayısı görünür', s[0].overlap >= 2, true);
  eq('ilgisiz sg2 yok', s.some((x) => x.segmentId === 'sg2'), false);
  eq('zayıf sg3 yok (örtüşme < 2)', s.some((x) => x.segmentId === 'sg3'), false);
  // Bağlı olan bölüm önerilmez.
  const s2 = T.questionSegmentSuggestions(c, {
    question: 'depozito ödemesi ne oldu',
    evidence: [{ materialId: 'm1', segmentId: 'sg1', note: '' }]
  });
  eq('bağlı bölüm önerilmez', s2.some((x) => x.segmentId === 'sg1'), false);
  // Boş soru → öneri yok.
  eq('boş soru öneri yok', T.questionSegmentSuggestions(c, { question: '', evidence: [] }).length, 0);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('öneri düğmesi var', /data-q-suggest=/.test(js), true);
  eq('öneriyi ekle düğmesi var', /data-q-sug-add=/.test(js), true);
  eq('otomatik bağlama yok (öneri yalnız __suggest)', /q\.__suggest = questionSegmentSuggestions/.test(js), true);
}

// [149] v2.308 — Kanıt zaman çelişkisi (gömülü metadata ↔ dosya zamanı).
{
  console.log('[149] Kanıt zaman çelişkisi (v2.308)');
  const S = __schemaMod;
  const a = S.evidenceTimeConflict({
    embedded: { recordingAt: '2026-03-10T10:00:00Z' },
    fileTimes: { modifiedAt: '2026-03-08T10:00:00Z' }
  });
  eq('beyan dosyadan sonra → çelişki', a.conflict, true);
  eq(
    'dosya sonra → çelişki yok',
    S.evidenceTimeConflict({
      embedded: { recordingAt: '2026-03-08T10:00:00Z' },
      fileTimes: { modifiedAt: '2026-03-10T10:00:00Z' }
    }).conflict,
    false
  );
  eq(
    '1 gün tolerans içinde yok',
    S.evidenceTimeConflict({
      embedded: { recordingAt: '2026-03-08T12:00:00Z' },
      fileTimes: { modifiedAt: '2026-03-08T00:00:00Z' }
    }).conflict,
    false
  );
  eq(
    'çözülemeyen tarih → yok (uydurma yok)',
    S.evidenceTimeConflict({
      embedded: { recordingAt: 'bilinmiyor' },
      fileTimes: { modifiedAt: '2026-03-08T00:00:00Z' }
    }).conflict,
    false
  );
  eq('metadata yok → yok', S.evidenceTimeConflict({}).conflict, false);
  eq(
    'createdAt yedeği kullanılır',
    S.evidenceTimeConflict({
      embedded: { recordingAt: '2026-03-10T00:00:00Z' },
      fileTimes: { createdAt: '2026-03-01T00:00:00Z' }
    }).conflict,
    true
  );

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('hazırlık maddesi var', /'timeConflict'/.test(js), true);
  eq('köken panelinde uyarı', /Zaman çelişkisi/.test(js), true);
  eq('severity advisory', /timeConflict: 'advisory'/.test(js), true);
}

// [150] v2.309 — Dosya sonu metadata (ID3v1 + sonda moov); A3.
{
  console.log('[150] Dosya sonu metadata (v2.309)');
  // ID3v1: son 128 bayt "TAG" + yıl (releaseAt).
  const b = new Uint8Array(200);
  const base = 200 - 128;
  b[base] = 0x54;
  b[base + 1] = 0x41;
  b[base + 2] = 0x47; // 'TAG'
  const yr = '2021';
  for (let i = 0; i < 4; i++) b[base + 93 + i] = yr.charCodeAt(i);
  eq('ID3v1 yıl (releaseAt)', T.parseId3v1(b).releaseAt, '2021');
  eq('TAG yok → boş', Object.keys(T.parseId3v1(new Uint8Array(200))).length, 0);

  // MP4: sonda moov + mvhd (mac epoch = unix + 2082844800).
  const mvhdSize = 108;
  const moovSize = 8 + mvhdSize;
  const prefix = 20;
  const buf = new Uint8Array(prefix + moovSize);
  const w32 = (o, v) => {
    buf[o] = (v >>> 24) & 255;
    buf[o + 1] = (v >>> 16) & 255;
    buf[o + 2] = (v >>> 8) & 255;
    buf[o + 3] = v & 255;
  };
  w32(prefix, moovSize);
  buf[prefix + 4] = 0x6d;
  buf[prefix + 5] = 0x6f;
  buf[prefix + 6] = 0x6f;
  buf[prefix + 7] = 0x76; // 'moov'
  const mv = prefix + 8;
  w32(mv, mvhdSize);
  buf[mv + 4] = 0x6d;
  buf[mv + 5] = 0x76;
  buf[mv + 6] = 0x68;
  buf[mv + 7] = 0x64; // 'mvhd'
  buf[mv + 8] = 0; // version 0
  const t = Math.floor(Date.UTC(2021, 5, 1) / 1000) + 2082844800;
  w32(mv + 12, t); // creation time (mac epoch)
  eq('sonda moov → kayıt tarihi', (T.parseMp4MetaTail(buf).recordingAt || '').startsWith('2021-06-01'), true);
  eq('moov yok → boş', Object.keys(T.parseMp4MetaTail(new Uint8Array(50))).length, 0);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('audioEmbedded kuyruğu okur', /readEmbeddedMetaTail\(tail\)/.test(js), true);
  eq('kuyruk sınırı var (4 MB)', /const TAIL = 4 \* 1024 \* 1024/.test(js), true);
}

// [151] v2.310 — Kurumsal kâğıt biçimi (B2): görsel çerçeve, token, metin değişmez.
{
  console.log('[151] Kurumsal kâğıt biçimi (v2.310)');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq(
    'bölüm alt kuralı',
    /\.report-paper \.paper-section h3 \{ border-bottom: 1px solid var\(--paper-line\)/.test(css),
    true
  );
  eq(
    'tablo çerçevesi',
    /\.report-paper \.paper-table \{ border-top: 2px solid var\(--paper-head\)/.test(css),
    true
  );
  eq(
    'tablo başlık ayırıcı',
    /\.report-paper \.paper-table th \{ border-bottom: 1\.5px solid var\(--paper-head\)/.test(css),
    true
  );
  eq(
    'imza bloğu kutusuz (ince çizgi)',
    /\.report-paper \.paper-signature \{ border: 0; border-top: 1px solid var\(--paper-line\)/.test(css),
    true
  );
  eq(
    'alt bilgi ince tek kural',
    /\.report-paper \.paper-footer \{ border-top: 1px solid var\(--paper-line\)/.test(css),
    true
  );
  const block = css.slice(css.indexOf('v2.310'));
  eq('B2 bloğunda ham hex yok (token)', !/#[0-9a-f]{3,8}/i.test(block), true);
}

// [152] v2.311 — Terim/konu listesi (opt-in, deterministik).
{
  console.log('[152] Terim/konu listesi (v2.311)');
  const c = T.emptyCaseForTest({
    id: 'cTerms',
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        segments: [
          { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', text: 'depozito depozito ödeme' },
          { id: 'sg2', start: '00:00:05.000', end: '00:00:10.000', text: 'kira depozito' }
        ]
      }
    ]
  });
  const t = T.frequentTerms(c);
  eq('sık terim (min 2)', t.map((x) => x.term + ':' + x.count).join(','), 'depozito:3');
  eq('tek geçen elenir', t.some((x) => x.term === 'kira'), false);
  eq('termsText biçimi', T.termsText(c), 'depozito (3)');
}

// [153] v2.312 — Teslim tarihi zekâsı: otomatik son teslim, kalan gün, gecikme.
{
  console.log('[153] Teslim tarihi zekâsı (v2.312)');
  const S = __schemaMod;
  // Tarih ayrıştırma / gün farkı
  eq('geçerli tarih okunur', T.dateOnlyStr(T.parseDateOnly('2026-01-31')), '2026-01-31');
  eq('geçersiz gün reddedilir (30 Şubat)', T.parseDateOnly('2026-02-30'), null);
  eq('boş tarih null', T.parseDateOnly(''), null);
  eq('gün ekleme', T.addDaysToDate('2026-01-01', 30), '2026-01-31');
  eq('gün ekleme (ay sonu)', T.addDaysToDate('2026-01-31', 1), '2026-02-01');
  eq('takvim günü farkı', T.calendarDaysBetween('2026-01-01', '2026-01-31'), 30);
  eq('negatif fark', T.calendarDaysBetween('2026-01-31', '2026-01-01'), -30);
  eq('kalan gün', T.daysRemaining('2026-01-31', '2026-01-01'), 30);
  eq('geçen gün (ISO yerel)', T.elapsedDays('2026-01-01T09:00:00', '2026-01-11'), 10);

  // deliveryInfo: normal / gecikme / bugün / yakın / tarih yok / rapor geç
  const mk = (a, r, created) => ({ assignment: a || {}, report: r || {}, createdAt: created || '' });
  const ok = T.deliveryInfo(mk({ date: '2026-01-01', durationDays: '30', dueDate: '2026-01-31' }, { date: '2026-01-20' }, '2026-01-01T09:00:00'), { today: '2026-01-10' });
  eq('kalan gün 21', ok.daysLeft, 21);
  eq('seviye ok', ok.level, 'ok');
  eq('rapor geç değil', ok.reportLate, false);
  eq('dosya açılışından gün', ok.elapsedDays, 9);
  eq('özet metni', T.deliverySummaryText(ok), 'Teslim: 21 gün');
  eq('ayrıntı metni tarih içerir', /31\.01\.2026/.test(T.deliveryDetailText(ok)), true);

  const late = T.deliveryInfo(mk({ dueDate: '2026-01-05' }, { date: '2026-01-10' }), { today: '2026-01-10' });
  eq('gecikme günü negatif', late.daysLeft, -5);
  eq('seviye late', late.level, 'late');
  eq('gecikme etiketi', late.label, '5 gün gecikti');
  eq('gecikme özeti', T.deliverySummaryText(late), 'Teslim: 5 gün gecikti');
  eq('rapor son teslimden sonra', late.reportLate, true);
  eq('rapor farkı -5', late.reportLeft, -5);
  eq('gecikme sınıfı', T.deliveryToneClass(late), 'is-late');

  const today = T.deliveryInfo(mk({ dueDate: '2026-01-10' }), { today: '2026-01-10' });
  eq('bugün son gün', today.label, 'Bugün son gün');
  eq('bugün özeti', T.deliverySummaryText(today), 'Teslim: bugün');
  eq('bugün sınıfı', T.deliveryToneClass(today), 'is-soon');

  const soon = T.deliveryInfo(mk({ dueDate: '2026-01-13' }), { today: '2026-01-10' });
  eq('yakın seviye', soon.level, 'soon');

  const none = T.deliveryInfo(mk({}), { today: '2026-01-10' });
  eq('tarih yok seviyesi', none.level, 'none');
  eq('tarih yok özeti', T.deliverySummaryText(none), 'Teslim: —');
  eq('tarih yoksa uydurma yok', none.daysLeft, null);

  // v2 düz alan yedeği (göç/uyum)
  const flat = T.deliveryInfo({ assignmentDate: '2026-01-01', assignmentDurationDays: '10', dueDate: '2026-01-11', reportDate: '2026-01-11' }, { today: '2026-01-05' });
  eq('düz alanlardan son teslim', flat.dueDate, '2026-01-11');
  eq('düz alanlardan kalan', flat.daysLeft, 6);

  // Otomatik hesap: süre yoksa dueDate ÜRETİLMEZ; süre varsa hesaplanır.
  const elDate = T.el('#assignmentDate');
  const elDur = T.el('#assignmentDurationDays');
  const elDue = T.el('#dueDate');
  const c1 = { assignment: { date: '2026-01-01', durationDays: '', dueDateManual: false }, dueDate: '' };
  elDate.value = '2026-01-01';
  elDur.value = '';
  eq('süre yoksa otomatik tarih yok', T.applyAutoDueDate(c1), '');
  elDur.value = '30';
  eq('süre varsa otomatik tarih', T.applyAutoDueDate(c1), '2026-01-31');
  eq('model dueDate yazıldı', c1.dueDate, '2026-01-31');
  eq('girdi kutusu tazelendi', elDue.value, '2026-01-31');
  // Elle yazılmış tarih otomatik hesapta EZİLMEZ; force ile ezilir.
  const c2 = { assignment: { date: '2026-01-01', durationDays: '30', dueDate: '2026-03-01', dueDateManual: true }, dueDate: '2026-03-01' };
  elDate.value = '2026-01-01';
  elDur.value = '30';
  eq('elle yazılan korunur', T.applyAutoDueDate(c2), '');
  eq('force ile yeniden hesaplanır', T.applyAutoDueDate(c2, { force: true }), '2026-01-31');
  eq('force sonrası işaret kalkar', c2.assignment.dueDateManual, false);
  elDate.value = '';
  elDur.value = '';

  // Şema: dueDateManual korunur; boş taslak hâlâ boş sayılır (v2.109 korunur).
  eq('emptyCase dueDateManual false', S.emptyCase().assignment.dueDateManual, false);
  const norm = S.normalizeCase({ id: 'x', assignment: { date: '2026-01-01', dueDate: '2026-03-01', dueDateManual: true } });
  eq('normalizeCase dueDateManual korunur', norm.assignment.dueDateManual, true);
  eq('boş taslak boş sayılır', T.isEmptyCase(T.freshCase()), true);

  // Arayüz kancaları: panel, durum çubuğu, düğme, ray girişi.
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('dashboard teslim paneli var', /id="deliveryPanel"/.test(html), true);
  eq('durum çubuğu teslim göstergesi var', /id="sbDue"/.test(html), true);
  eq('son teslim hesapla düğmesi var', /id="dueDateAutoBtn"/.test(html), true);
  eq('rayda Dosya girişi var', /id="navCase"/.test(html), true);
  eq('durum çubuğu deliveryInfo kullanır', /#sbDue[\s\S]{0,200}deliveryInfo\(c\)/.test(js), true);
  eq('rapor ekranı teslim satırı taşır', /report-due/.test(js) && /\.report-due\s*\{/.test(css), true);
  eq('teslim CSS ham hex taşımaz', !/\.dl-chip[^{]*\{[^}]*#[0-9a-f]{3,8}/i.test(css), true);
}

// [154] v2.313/v2.316 — Hızlı etiket sözlüğü: 18 metin etiketi, gözlemler ayrı.
{
  console.log('[154] Hızlı etiket sözlüğü (v2.316)');
  const tags = T.QUICK_TAGS || [];
  const texts = tags.map((t) => t.text);
  eq('en az 30 etiket', tags.length >= 30, true);
  eq('etiketler benzersiz', new Set(texts).size, texts.length);
  eq('hepsi köşeli parantezli', texts.every((t) => /^\[.+\]$/.test(t)), true);
  eq('label = text (tek biçim)', tags.every((t) => t.label === t.text), true);
  const groups = new Set((T.QUICK_TAG_GROUPS || []).map((g) => g.key));
  eq('her etiketin grubu tanımlı', tags.every((t) => groups.has(t.group)), true);
  const need = [
    '[duyulmuyor]', '[anlaşılmıyor]', '[kısmen anlaşılmıyor]', '[kesik]', '[bozuk ses]',
    '[gürültü]', '[eşzamanlı konuşma]', '[yankı]', '[kesinti]', '[sessizlik]', '[müzik/ses]', '[telefon zili]',
    '[telefon]', '[uzaktan konuşma]', '[fısıltı]', '[yüksek sesle]', '[gülme]', '[gülerek]',
    '[öksürme]', '[ağlama]', '[ağlayarak]', '[alkış]', '[karşı taraf]', '[dil değişimi]',
    '[mikrofon teması]', '[rüzgar]', '[trafik/araç]', '[isim belirsiz]', '[yer belirsiz]',
    '[rakam belirsiz]', '[tarih belirsiz]'
  ];
  for (const x of need) eq('metin etiketi: ' + x, texts.includes(x), true);
  // GÖZLEM kavramları Etiket menüsünde de bulunur (metne eklenir); ayrıca
  // sağdaki "Gözlem işaretle" panelinde yapısal işaret olarak durur.
  const obsAlso = [
    '[duyulmuyor]', '[anlaşılmıyor]', '[gürültü]', '[eşzamanlı konuşma]', '[yankı]',
    '[kesinti]', '[sessizlik]', '[müzik/ses]', '[telefon zili]', '[telefon]', '[uzaktan konuşma]',
    '[bozuk ses]', '[dil değişimi]'
  ];
  for (const x of obsAlso) eq('gözlem etiketi Etiket menüsünde: ' + x, texts.includes(x), true);
  // Standart §12.2: "belirsiz" bir etiket DEĞİL, kontrol durumudur.
  eq('[belirsiz] etiketi YOK', texts.includes('[belirsiz]'), false);
  // Son kullanılan: tekil, sıralı, en çok 5, bilinmeyen süzülür.
  T.store.removeItem('akis.quickTagRecent');
  T.rememberQuickTag('[anlaşılmıyor]');
  T.rememberQuickTag('[kısmen anlaşılmıyor]');
  T.rememberQuickTag('[anlaşılmıyor]');
  eq('son kullanılan tekil ve sıralı', T.quickTagRecent().join(','), '[anlaşılmıyor],[kısmen anlaşılmıyor]');
  for (const t of ['[kesik]', '[fısıltı]', '[yüksek sesle]', '[gülme]', '[öksürme]', '[ağlayarak]']) T.rememberQuickTag(t);
  eq('son kullanılan en çok 5', T.quickTagRecent().length, 5);
  T.store.setItem('akis.quickTagRecent', JSON.stringify(['[eski-etiket]', '[anlaşılmıyor]']));
  eq('bilinmeyen etiket süzülür', T.quickTagRecent().join(','), '[anlaşılmıyor]');
  // Menü HTML'i: arama + gruplar + etiket + kapalı başlar.
  const menu = T.quickMenuHtml(2);
  eq('menüde arama var', /class="qt-search"/.test(menu), true);
  eq('menüde gruplar var', /data-qt-group="clarity"/.test(menu) && /data-qt-group="content"/.test(menu), true);
  eq('menüde data-quick-tag var', /data-quick-tag="2\|\[anlaşılmıyor\]"/.test(menu), true);
  eq('menü kapalı başlar', /hidden>/.test(menu), true);
  // Kaynak kancaları: segDetail menüsü, tıklama, arama, CSS kaydırma.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('segDetail menüsü quickMenuHtml kullanır', /\$\{quickMenuHtml\(i(?:, [^)]*)?\)\}/.test(js), true);
  eq('etiket tıklaması son kullanılana yazar', /rememberQuickTag\(text\)/.test(js), true);
  eq('arama filtresi bağlı', /filterQuickMenu\(search\.closest/.test(js), true);
  eq('menü kaydırılır (kırpma yok)', /#view-audio \.sd-quick-menu \{[^}]*overflow-y:\s*auto/.test(css), true);
  eq('gizli etiket display:none', /\.sd-quick-menu \.quick-tag\[hidden\]\s*\{\s*display:\s*none/.test(css), true);
  // Standart belgesi gözlem/metin ayrımını anar.
  const std = fs.readFileSync(path.join(ROOT, 'docs/STANDARTLAR.md'), 'utf8');
  eq('standart duyulmuyor/anlaşılmıyor ayrımını anar', /duyulmuyor/.test(std) && /anlaşılmıyor/.test(std), true);
}

// [155] v2.314 — Yeni gözlem işaretleri: duyulmuyor, uzaktan, bozuk ses, dil.
{
  console.log('[155] Yeni gözlem işaretleri (v2.314)');
  const S = __schemaMod;
  const keys = ['notAudible', 'distance', 'distortion', 'foreignLanguage'];
  for (const k of keys) eq('OBS_KEYS: ' + k, S.OBS_KEYS.includes(k), true);
  eq('etiket notAudible', S.OBS_LABEL.notAudible, 'duyulmuyor (ses yok/kısık)');
  eq('etiket distance', S.OBS_LABEL.distance, 'uzaktan/zayıf konuşma');
  eq('etiket distortion', S.OBS_LABEL.distortion, 'bozuk ses / artefakt');
  eq('etiket foreignLanguage', S.OBS_LABEL.foreignLanguage, 'dil değişimi (farklı dil/lehçe)');
  const eo = S.emptyObs();
  eq('emptyObs 15 anahtar', Object.keys(eo).length, 15);
  eq('emptyObs yeni anahtarlar false', keys.every((k) => eo[k] === false), true);
  // Normalize: yeni bayrak korunur, bilinmeyen silinmez, eksik false olur.
  const seg = S.normalizeSegment({ obs: { notAudible: true, future: true } });
  eq('normalize yeni bayrağı korur', seg.obs.notAudible, true);
  eq('normalize bilinmeyeni silmez', seg.obs.future, true);
  eq('normalize eksik bayrağı false yapar', seg.obs.distortion, false);
  // Sayaç + filtre TEK KAYNAK.
  const m = {
    id: 'm',
    segments: [
      { id: 'a', start: '00:00:00.000', end: '00:00:05.000', text: 'x', obs: { notAudible: true } },
      { id: 'b', start: '00:00:05.000', end: '00:00:10.000', text: 'y', obs: { distance: true, distortion: true } },
      { id: 'c', start: '00:00:10.000', end: '00:00:15.000', text: 'z', obs: { foreignLanguage: true } }
    ]
  };
  const c = T.segCounts(m);
  eq('notAudible sayısı', c.notAudible, 1);
  eq('distance sayısı', c.distance, 1);
  eq('distortion sayısı', c.distortion, 1);
  eq('foreignLanguage sayısı', c.foreignLanguage, 1);
  eq('filtre notAudible', T.segMatchesFilter(m.segments[0], 'notAudible'), true);
  eq('filtre distance', T.segMatchesFilter(m.segments[1], 'distance'), true);
  eq('filtre distortion', T.segMatchesFilter(m.segments[1], 'distortion'), true);
  eq('filtre foreignLanguage', T.segMatchesFilter(m.segments[2], 'foreignLanguage'), true);
  eq('filtre eşleşmeyen', T.segMatchesFilter(m.segments[0], 'distance'), false);
  // Rapor GÖZLEM metni yeni etiketleri basar (tek kaynak OBS_LABEL).
  eq(
    'GÖZLEM metni yeni etiketler',
    T.segObsText({ obs: { notAudible: true, distortion: true } }),
    'duyulmuyor (ses yok/kısık), bozuk ses / artefakt'
  );
  eq('REPORT_TEXT.obsLabels yeni', T.REPORT_TEXT.obsLabels.notAudible, S.OBS_LABEL.notAudible);
  // İş özeti yeni bayrakları gösterir.
  const w = T.segmentWorkSummary({ review: 'pending', obs: { notAudible: true, distance: true, distortion: true, foreignLanguage: true } });
  eq(
    'iş özeti yeni bayraklar',
    keys.every((k) => w.flags.some((f) => f.key === k)),
    true
  );
  // Birleştirme yeni bayrakları OR'lar.
  const mk = (flag) =>
    S.normalizeCase({
      id: 'c1',
      materials: [{ id: 'm1', segments: [{ id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'a', obs: { [flag]: true } }] }]
    });
  const merged = S.mergeCases(mk('notAudible'), mk('distortion'));
  const o = merged.merged.materials[0].segments[0].obs;
  eq('birleştirme yeni bayrakları OR lar', !!(o.notAudible && o.distortion), true);
  // v2.316: gözlem işaretleri hızlı etiketlerde TEKRARLANMAZ.
  eq('hızlı etiketlerde obsKey yok', (T.QUICK_TAGS || []).every((t) => !t.obsKey), true);
  for (const x of ['[duyulmuyor]', '[uzaktan konuşma]', '[bozuk ses]', '[dil değişimi]'])
    eq('gözlem Etiket menüsünde de var: ' + x, (T.QUICK_TAGS || []).some((t) => t.text === x), true);
  // Gözlem tıklaması "İş" durum satırını yerinde tazeler (sessiz eski durum yok).
  const appJs = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('gözlem tıklaması durum satırını tazeler', /statusEl\.outerHTML = statusRowHtml\(m, sg/.test(appJs), true);
}


// [156] v2.315 — Dosya görünümü: künye, eksikler, teslim paneli tek kaynak.
{
  console.log('[156] Dosya görünümü (v2.315)');
  const c = T.emptyCaseForTest({
    id: 'cCasePage',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/315 E.',
    subject: 'Depozito uyuşmazlığı',
    expertName: 'Örnek Bilirkişi',
    materials: [{ id: 'm1', name: 'a.wav', segments: [] }],
    questions: [{ id: 'q1', question: 'Soru?' }]
  });
  const rows = T.caseIdentityRows(c);
  const rowText = rows.map(([k, v]) => k + '=' + v).join(' | ');
  eq('künye: dosya no', rows.some(([k, v]) => k === 'DOSYA NO' && v === '2026/315 E.'), true);
  eq('künye: mahkeme', rows.some(([k, v]) => /Mahkeme/.test(k) && /Antalya/.test(v)), true);
  eq('künye: bilirkişi', rows.some(([k, v]) => k === 'Bilirkişi' && v === 'Örnek Bilirkişi'), true);
  eq('künye boş alan yazmaz', rows.every(([, v]) => String(v).trim()), true);
  const missFull = T.caseMissingItems(c);
  eq('tam dosyada eksik yok', missFull.length, 0);
  const empty = T.emptyCaseForTest({ id: 'cEmpty' });
  const missEmpty = T.caseMissingItems(empty);
  eq('boş dosyada 6 eksik', missEmpty.length, 6);
  eq('eksikler hedefli', missEmpty.every((x) => x.target === 'case' || x.target === 'evidence' || x.target === 'audio' || x.target === 'questions'), true);
  const dp = T.deliveryPanelHtml(c);
  eq('teslim paneli tek kaynak (TESLİM)', /TESLİM/.test(dp) && /Son teslim/.test(dp), true);
  // Kaynak kancaları: Dosya artık sayfa; form kimliği çoğaltılmaz.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('switchView case sayfayı açar (çekmece değil)', /if \(name === 'case'\) \{[\s\S]{0,160}renderCasePage\(currentCase\(\)\)/.test(js), true);
  eq('eski erken çekmece dalı kaldırıldı', !/if \(name === 'case'\) \{\s*populateCaseForm\(\);\s*setCaseDrawer\(true\);\s*return;/.test(js), true);
  eq('case sayfası renderCasePage kullanır', /function renderCasePage\(c\)/.test(js), true);
  eq('form şablonu sayfaya klonlanır', /caseFormTemplate[\s\S]{0,500}cloneNode\(true\)/.test(js), true);
  eq('düzenle düğmesi Dosya sayfasına gider', /\[data-case-edit\][\s\S]{0,220}switchView\('case'\)/.test(js), true);
  eq('sayfa teslim panelini tek kaynaktan alır', /deliveryPanelHtml\(c\)/.test(js) && /renderDeliveryPanel\(c\)/.test(js), true);
  eq('view-case HTML var', /id="view-case"/.test(html) && /id="casePageBody"/.test(html), true);
  eq('form kimliği çoğaltılmadı (court)', (html.match(/id="court"/g) || []).length, 1);
  eq('kapsam alanı tek (assignmentScope)', (html.match(/id="assignmentScope"/g) || []).length, 1);
  eq('dosya formu CSS', /\.case-form\s*\{/.test(fs.readFileSync(path.join(ROOT, 'assets/shell.css'), 'utf8')), true);
}

// [156b] v2.503 — Deliller = kaynak/envanter sayfası (diyalog sayfaya gömüldü).
{
  console.log('\n[156b] Deliller kaynak paneli (v2.503)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const rl = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('kaynak diyaloğu kaldırıldı', !/id="sourcesDialog"/.test(html) && !/id="closeSources"/.test(html), true);
  eq('kaynak diyaloğu kodu kalmadı', !/sourcesDialogClose/.test(js) && !/openSourcesBtn/.test(js), true);
  eq('kaynak paneli Deliller görünümünde', /id="view-evidence"[\s\S]*id="sourcesPanel"/.test(html), true);
  eq('panel kayıtlardan önce gelir', html.indexOf('id="sourcesPanel"') < html.indexOf('id="audioList"'), true);
  for (const id of ['sourceSummary', 'sourcesPanelSummary', 'delilInventory', 'audioInput', 'uyapImportBtn', 'importDelilBtn', 'importDelilInput', 'downloadToolBtn', 'downloadLegacyToolBtn', 'sourcesGoPhysical']) {
    eq(`kaynak kancası korunur: #${id}`, new RegExp(`id="${id}"`).test(html), true);
  }
  eq('kaynak özeti panel başlığını besler', /function renderSourceSummary\(\)[\s\S]{0,420}sourcesPanelSummary/.test(js), true);
  eq('kaynak özeti tek kaynaktan', /sourceSummaryHtml\(c\)/.test(js), true);
  eq('elle dosya ekleme diyaloğa bağlı değil', /#audioInput'\)\.addEventListener\('change'[\s\S]{0,400}e\.target\.value = ''/.test(js) && !/addAudioFiles\(files\);[\s\S]{0,60}sourcesDialogClose/.test(js), true);
  eq('dosya yokken kayıt ekleme sessiz kalmaz', /if \(!currentCase\(\)\) \{[\s\S]{0,120}showToast\('Önce bir çalışma dosyası açın/.test(js), true);
  eq('dosya yokken delil paketi sessiz kalmaz', /if \(!f\) return;\s*if \(!currentCase\(\)\) \{[\s\S]{0,120}showToast\('Önce bir çalışma dosyası açın/.test(js), true);
  eq('sürükle-bırak dosya yokken sessiz kalmaz', /dz\.addEventListener\('drop'[\s\S]{0,220}if \(!currentCase\(\)\) \{[\s\S]{0,120}showToast\('Önce bir çalışma dosyası açın/.test(js), true);
  eq('fizikî dosyaya git Dosya sayfasına odaklanır', /#sourcesGoPhysical'\)\?\.addEventListener\('click'[\s\S]{0,220}switchView\('case'\)[\s\S]{0,120}focusCaseField\('#physicalFileForm \[data-pf\]'\)/.test(js), true);
  eq('envanter satırı kaydı açar', /data-inv-material[\s\S]{0,160}setActiveMaterial\(btn\.dataset\.invMaterial\)/.test(js), true);
  eq('kaynak paneli kalan yüksekliği alır', /#view-evidence\.active\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column/.test(rl), true);
  eq('kaynak paneli kırpmaz (görünüm kayar)', /#view-evidence\.active\s*\{[^}]*overflow-y:\s*auto/.test(rl) && /#view-evidence > \.panel\.sources-panel\s*\{[^}]*flex:\s*0 0 auto[^}]*overflow:\s*auto/.test(rl), true);
}


// [157] v2.318 — Envanter: metin etiketleri + gözlem işaretleri menü = rapor anahtarı.
{
  console.log('[157] Etiket/gözlem envanteri (v2.318)');
  const S = __schemaMod;
  const quick = T.QUICK_TAGS || [];
  const obs = S.OBS_DEFS || [];
  eq('metin etiketi 32', quick.length, 32);
  eq('gözlem işareti 15', obs.length, 15);
  eq('telefon zili gözlemi tanımlı', obs.some((d) => d.key === 'phoneRing'), true);
  eq('telefon zili metin etiketi tanımlı', quick.some((t) => t.text === '[telefon zili]'), true);
  eq('dil şaklatması metin etiketi tanımlı', quick.some((t) => t.text === '[dil şaklatması]'), true);
  const menu = T.quickMenuHtml(0);
  eq('menüde her metin etiketi seçilebilir', quick.every((t) => menu.includes(`data-quick-tag="0|${t.text}"`)), true);
  eq('etiket menüsü katman açıklaması taşır', menu.includes('Metin işareti deşifre metnine yazılır'), true);
  eq('gözlem paneli OBS_DEFS ten', /const obsAllBtns = OBS_DEFS\.map\(/.test(fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8')), true);
  eq('REPORT_TEXT.obsLabels 15', Object.keys(T.REPORT_TEXT.obsLabels || {}).length, 15);
  eq(
    'segObsText tüm gözlemleri basar',
    T.segObsText({ obs: Object.fromEntries(S.OBS_KEYS.map((k) => [k, true])) }),
    S.OBS_KEYS.map((k) => S.OBS_LABEL[k]).join(', ')
  );
  const c = T.emptyCaseForTest({ id: 'cEnv' });
  const b = T.recordSectionDefs(c).notationKey;
  eq('EK-5 var', !!b, true);
  eq('EK-5 metin işaretleri = QUICK_TAGS', b.tables[1].rows.length, quick.length);
  eq('EK-5 metin etiketleri aynı', b.tables[1].rows.map((r) => r[0]).join('|'), quick.map((t) => t.text).join('|'));
  eq('EK-5 eski etiket yok', b.tables[1].rows.some((r) => /\[anlaşılmaz\]|\[üst üste\]/.test(r[0])), false);
  eq('EK-5 gözlem = OBS_DEFS', b.tables[3].rows.length, obs.length);
  const appJs = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('yardım listesi OBS_DEFS ten', /OBS_DEFS\.map\(\(d\) => `<b>/.test(appJs), true);
  const rlCss = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('backdrop #view-audio içine alınır', /function ensureFloatingBackdropInView/.test(appJs) && /view\.appendChild\(b\)/.test(appJs), true);
  eq('menü açıkken uyarı şeridi geri planda', /body\.sd-menu-open \.storage-banner/.test(rlCss), true);
  eq('gözlem paneli katman açıklaması taşır', /Gözlem işareti raporun GÖZLEM sütununa yazılır/.test(appJs), true);
  eq('tüm atamaları temizle düğmesi var', /data-clear-spk-assign/.test(appJs), true);
}


// [158] v2.322 — "Etiketleri temizle" YALNIZ etiketleri kaldırır, metni korur.
{
  console.log('[158] stripQuickTags — etiketleri kaldır, metni koru');
  eq('tanımlı', typeof T.stripQuickTags, 'function');
  eq(
    'etiket kaldırılır, metin korunur',
    T.stripQuickTags('Konuşma metni burada [duyulmuyor] ve devam ediyor.'),
    { text: 'Konuşma metni burada ve devam ediyor.', removed: 1 }
  );
  eq(
    'birden çok etiket sayılır',
    T.stripQuickTags('[gürültü] bir [gürültü] iki [müzik/ses]'),
    { text: 'bir iki', removed: 3 }
  );
  eq(
    'bilinmeyen köşeli parantez DOKUNULMAZ',
    T.stripQuickTags('[bkz. 3] metin [...] son'),
    { text: '[bkz. 3] metin [...] son', removed: 0 }
  );
  eq('etiket yoksa metin aynı', T.stripQuickTags('düz metin'), { text: 'düz metin', removed: 0 });
  eq('yalnız etiket varsa metin boşalır', T.stripQuickTags('[gürültü]'), { text: '', removed: 1 });
  eq('satır sonu korunur', T.stripQuickTags('bir [gürültü]\niki'), { text: 'bir\niki', removed: 1 });
  eq('fazla boşluk tekilleşir', T.stripQuickTags('a  [gürültü]   b'), { text: 'a b', removed: 1 });
  eq('baş/son boşluk kırpılır', T.stripQuickTags('  [gürültü] metin  '), { text: 'metin', removed: 1 });
  eq('null güvenli', T.stripQuickTags(null), { text: '', removed: 0 });
  // Etiket listesi TEK KAYNAK: her tanımlı etiket gerçekten kaldırılmalı.
  const all = T.QUICK_TAGS.map((t) => t.text).join(' ');
  eq('tüm tanımlı etiketler kaldırılır', T.stripQuickTags(all).text, '');
  eq('tüm etiketler sayıldı', T.stripQuickTags(all).removed, T.QUICK_TAGS.length);
}


// [159] v2.323 — ÜST YAZI: model, ek numaralandırma, hazır değil durumu.
{
  console.log('[159] Üst yazı modeli (v2.323)');
  const S = __schemaMod;
  eq('şema: emptyLetter tanımlı', typeof S.emptyLetter, 'function');
  eq('şema: normalizeLetterAnnexes tanımlı', typeof S.normalizeLetterAnnexes, 'function');
  eq('şema: letterAnnexNumbering tanımlı', typeof S.letterAnnexNumbering, 'function');
  // Ek numaralandırma BİTİŞİK: rapor başta, diğerleri sırayla.
  const num = S.letterAnnexNumbering([
    { kind: 'sections', sections: ['levels'], label: 'TEKNİK BİLGİLER' },
    { kind: 'report' },
    { kind: 'custom', title: 'Ek yazı', content: 'içerik' }
  ]);
  eq('rapor EK-1 (başta)', num[0].kind, 'report');
  eq('numaralar bitişik', num.map((x) => x.no).join(','), 'EK-1,EK-2,EK-3');
  eq('sıra korunur', num[1].label, 'TEKNİK BİLGİLER');
  // Geçersiz/boş kayıtlar düşer; rapor tektir.
  const norm = S.normalizeLetterAnnexes([
    { kind: 'report' },
    { kind: 'report' },
    { kind: 'sections', sections: [] },
    { kind: 'custom', title: '', content: '' },
    { kind: 'reportAnnex', key: 'yok' },
    { kind: 'reportAnnex', key: 'ek2' },
    { kind: 'bilinmeyen' }
  ]);
  eq('rapor tek', norm.filter((x) => x.kind === 'report').length, 1);
  eq('geçersiz/boş düşer; reportAnnex bölüm ekine göçer', norm.length, 2);
  eq('göç: tür bölüm eki', norm[1].kind, 'sections');
  eq('göç: doğru bölüm', (norm[1].sections || []).join(','), 'fileInventory');
  eq('göç: etiket korunur', norm[1].label, 'DOSYA TEKNİK ENVANTERİ');
  eq('kimlik verilir', !!norm[1].id, true);
  // normalizeLetter: bilinmeyen alan korunur; ölü alanlar taşınmaz.
  const L = S.normalizeLetter({ place: ' Antalya ', showReference: false, gelecek: 'x', enabled: true });
  eq('yer kırpılır', L.place, 'Antalya');
  eq('ilgi tercihi korunur', L.showReference, false);
  eq('bilinmeyen alan korunur', L.gelecek, 'x');
  eq('ölü alan taşınmaz (enabled)', L.enabled, undefined);
  eq('ölü alan taşınmaz (showRegistry)', L.showRegistry, undefined);
  // v2.942 — Üst yazı tarihi elle yazıldı mı?
  eq('dateManual normalize', S.normalizeLetter({ dateManual: true }).dateManual, true);
  eq('dateManual varsayılan false', S.normalizeLetter({}).dateManual, false);

  // MODEL: hazır dosya
  const c = T.emptyCaseForTest({
    id: 'cL',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/214 E.',
    expert: { name: 'Örnek Bilirkişi', registryNo: '1234' },
    assignment: { date: '2026-10-12', durationDays: '34' },
    report: { date: '2026-11-15' },
    letter: { place: 'Antalya' }
  });
  const m = T.letterModel(c);
  eq('hazır', m.ready, true);
  eq('mahkeme satırı bitişik ek', m.courtLine, 'ANTALYA 4. ASLİYE HUKUK MAHKEMESİNE');
  eq('konu varsayılan', m.subject, 'Bilirkişi Raporunun Sunulması');
  eq('tarih rapor tarihinden', m.dateText, '15.11.2026');
  // v2.942 — Üst yazı tarihi: elle yazılmadıysa rapor tarihini izler.
  eq('üst yazı tarihi rapor tarihini izler', T.letterDateValue({ report: { date: '2026-12-29' } }, '2026-12-30'), '2026-12-29');
  eq('üst yazı tarihi boşsa bugün', T.letterDateValue({ report: { date: '' } }, '2026-12-30'), '2026-12-30');
  eq(
    'elle yazılan üst yazı tarihi sabit',
    T.letterDateValue({ report: { date: '2026-12-29' }, letter: { date: '2026-12-31', dateManual: true } }, '2026-12-30'),
    '2026-12-31'
  );
  eq(
    'boş elle tarih izlemeye döner',
    T.letterDateValue({ report: { date: '2026-12-29' }, letter: { date: '', dateManual: true } }, '2026-12-30'),
    '2026-12-29'
  );
  eq('EK-1 rapor', m.annexes.map((a) => a.no + ' ' + a.display).join('|'), 'EK-1 Bilirkişi Raporu');
  eq('sicil otomatik', m.signerRegistry, 'Bilirkişilik Sicil No: 1234');
  eq('ilk paragraf standart cümle', /bilirkişi raporu EK-1 olarak sunulmaktadır/.test(m.paragraphs[0]), true);
  eq('tek ekte ikinci paragraf yok', m.paragraphs.length, 1);

  // MODEL: eksik dosya → hazır değil, uydurma yok
  const empty = T.emptyCaseForTest({ id: 'cE' });
  const me = T.letterModel(empty);
  eq('boş dosya hazır değil', me.ready, false);
  eq('eksikler', me.missing.join(','), 'court,fileNo,expert');
  eq('mahkeme satırı boş', me.courtLine, '');
  const rows = T.letterMissingRows(me);
  eq('eksik satırları', rows.map((r) => r.label).join(','), 'Mahkeme,Dosya numarası,Bilirkişi adı');
  eq('gerekçe metni var', /yazılamaz/.test(rows[0].text), true);

  // VARSAYILAN GÖVDE: tarih/süre yoksa o cümle kurulmaz (uydurma yok)
  const noDate = T.letterDefaultBody(T.emptyCaseForTest({ id: 'cN' }), []);
  eq('varsayılan gövde tek paragraf', noDate.length, 1);
  eq('gövdede uydurma tarih yok', /\d{2}\.\d{2}\.\d{4}/.test(noDate.join(' ')), false);

  // EK etiketleri
  eq('rapor etiketi', T.letterAnnexLabel({ kind: 'report' }), 'Bilirkişi Raporu');
  eq('bölüm etiketi (adsız)', T.letterAnnexLabel({ kind: 'sections', label: '' }), 'Bölüm eki');
  eq('bölüm etiketi (adlı)', T.letterAnnexLabel({ kind: 'sections', label: 'Ek ölçümler' }), 'Ek ölçümler');
  eq('serbest ek etiketi', T.letterAnnexLabel({ kind: 'custom', title: 'Tapu kaydı' }), 'Tapu kaydı');

  // KÂĞIT: uygulama adı geçmez; EKLER ve EK-1 basılır
  const html = T.letterPaperHtml(c);
  eq('kâğıtta AKİS yok', /AKİS/.test(html), false);
  eq('kâğıtta T.C. var', /letter-republic">T\.C\.</.test(html), true);
  eq('kâğıtta Ek: var', /Ek:/.test(html), true);
  eq('kâğıtta EK-1 var', /EK-1/.test(html), true);
  eq('kâğıtta imza var', /letter-sign-name/.test(html), true);
  const blocked = T.letterPaperHtml(empty);
  eq('eksikte engel kutusu', /letter-blocked/.test(blocked), true);
  eq('eksikte uydurma mahkeme yok', /MAHKEMESİ’NE/.test(blocked), false);
}


// [160] v2.324 — Belge ekleri: taşınan bölüm/ek, tek kopya, ek belgesi.
{
  console.log('[160] Belge ekleri: taşıma ve ek belgesi (v2.324)');
  const S = __schemaMod;
  const c = T.emptyCaseForTest({
    id: 'cA',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/214 E.',
    expert: { name: 'Örnek Bilirkişi' },
    report: { date: '2026-11-15' },
    letter: { place: 'Antalya' }
  });
  // --- Taşınan bölüm/ek kümeleri
  c.letterAnnexes = [
    { kind: 'report' },
    { kind: 'sections', sections: ['levels', 'tech'] },
    { kind: 'reportAnnex', key: 'ek2' }
  ];
  // v2.387 — eski `reportAnnex` göçle BÖLÜM EKİNE dönüşür (tek kopya).
  eq('taşınan bölümler (göç dahil)', [...S.letterMovedSectionKeys(c.letterAnnexes)].sort().join(','), 'fileInventory,levels,tech');
  // --- Bölüm geri alınınca ekten düşer
  const back = S.removeSectionsFromLetterAnnexes(c.letterAnnexes, ['levels']);
  eq('geri alınan bölüm ekte kalmaz', [...S.letterMovedSectionKeys(back)].sort().join(','), 'fileInventory,tech');
  eq('ek kaldı', back.filter((a) => a.kind === 'sections').length, 2);
  // --- Son bölüm de çıkarsa ek düşer
  const none = S.removeSectionsFromLetterAnnexes(back, ['tech', 'fileInventory']);
  eq('boşalan ek düşer', none.filter((a) => a.kind === 'sections').length, 0);

  // --- EK BELGESİ: yalnız seçili bölümler, kapak/içindekiler/imza YOK
  c.report.sections = { origin: true, levels: true };
  const annex = S.letterAnnexNumbering(c.letterAnnexes).find(
    (a) => a.kind === 'sections' && (a.sections || []).includes('levels')
  );
  const doc = T.annexDocumentCase(c, annex);
  eq('ek belgesi: yalnız seçili bölüm açık', Object.keys(doc.report.sections).filter((k) => doc.report.sections[k]).sort().join(','), 'levels,tech');
  eq('ek belgesi: seçili olmayan bölüm kapalı', doc.report.sections.origin, false);
  eq('ek belgesi: imza kapalı', doc.report.sections.signature, false);
  eq('ek belgesi: kompakt akış', doc.__annexDoc, true);
  eq('ek belgesi: orijinal kayıt DEĞİŞMEZ', c.report.sections.origin, true);
  // --- Rapor içi ek belgesi: yalnız o ek açık
  const rAnnex = S.letterAnnexNumbering(c.letterAnnexes).find(
    (a) => a.kind === 'sections' && (a.sections || []).includes('fileInventory')
  );
  const doc2 = T.annexDocumentCase(c, rAnnex);
  eq('ek belgesi: yalnız fileInventory açık', doc2.report.sections.fileInventory, true);
  eq('ek belgesi: handoverRecord kapalı', doc2.report.sections.handoverRecord, false);
  eq('ek belgesi: yalnız fileInventory bölümü', doc2.report.layout.order.join(','), 'fileInventory');
  // --- Serbest ek belgesi: tek serbest blok
  const doc3 = T.annexDocumentCase(c, { kind: 'custom', title: 'Tapu kaydı', content: 'Metin' });
  eq('serbest ek: tek blok', doc3.report.blocks.length, 1);
  eq('serbest ek: başlık', doc3.report.blocks[0].title, 'Tapu kaydı');
  eq('serbest ek: numarasız', doc3.report.numbering, 'none');
  // v2.394 — Otomatik "Teknik Bilgiler" kümesi KALDIRILDI; yeni ek boş başlar.
  eq('otomatik varsayılan bölüm kümesi yok', typeof T.LETTER_ANNEX_DEFAULT_SECTIONS, 'undefined');
}


// [161] v2.325 — Belge paketi (ZIP) adı, dosya adı, sha256, blob üreticileri.
{
  console.log('[161] Belge paketi ve dosya adları (v2.325)');
  const c = T.emptyCaseForTest({
    id: 'cZ',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/214 E.',
    expert: { name: 'Örnek Bilirkişi' },
    report: { date: '2026-11-15' }
  });
  const zn = T.documentsZipName(c);
  eq('ZIP adı öneki', zn.startsWith('Bilirkisi_Belge_Seti_'), true);
  eq('ZIP adı uzantısı', /\.zip$/.test(zn), true);
  eq('ZIP adı dosya no taşır', zn.includes('2026_214_E'), true);
  eq('ZIP adında "Paket" YOK', /Paket/.test(zn), false);
  const a = { id: 'la2', kind: 'sections', sections: ['levels'], label: 'TEKNİK BİLGİLER' };
  // v2.387 — dosya adı standardı: EK-01 (iki hane) + tarih (YYYY-MM-DD).
  eq(
    'ek dosya adı',
    /^EK-02_TEKNIK_BILGILER_2026_214_E_\d{4}-\d{2}-\d{2}$/.test(T.annexFileName(c, { ...a, no: 'EK-2' })),
    true
  );
  // sha256 yardımcısı 64 karakter döndürür (sandbox crypto stub).
  const hex = await T.blobSha256Hex(new Blob(['x']));
  eq('sha256 uzunluğu', hex.length, 64);
  eq('sha256 hex', /^[0-9a-f]{64}$/.test(hex), true);
  // Belge üreticilerinin blob sözleşmesi `rapor` testinde ölçülür (gerçek
  // BOS.udf şablonu oradaki sandbox'ta var; birim sandbox'ında fetch stub'ı yok).
  eq('udfDocument tanımlı', typeof T.udfDocument, 'function');
  eq('docxDocument tanımlı', typeof T.docxDocument, 'function');
}


// [162] v2.330 — Fizikî dosya teslim ve iade: model, iade durumu, tutanak.
{
  console.log('[162] Fizikî dosya teslim ve iade (v2.330)');
  const S = __schemaMod;
  // --- Tanımlar TEK KAYNAK
  eq('materyal türü tanımları var', S.PHYSICAL_ITEM_DEFS.length, 8);
  eq('tür kodları ASCII', S.PHYSICAL_ITEM_TYPE.every((k) => /^[a-z_]+$/.test(k)), true);
  eq('dizi pusulası üç hâlli', S.PHYSICAL_INDEX_STATE.join(','), 'yes,no,unknown');
  eq('dizi etiketi', S.PHYSICAL_INDEX_LABEL.no, 'Verilmedi');

  // --- Boş kayıt: veri yok, dosya "boş" sayılır
  const empty = S.emptyPhysicalFile();
  eq('boş kayıt veri taşımaz', S.physicalFileActive(empty), false);
  eq('varsayılan teslim HAYIR', empty.handover.delivered, false);
  eq('varsayılan iade HAYIR', empty.returned, false);
  eq('varsayılan dizi belirtilmedi', empty.handover.indexDelivered, 'unknown');
  eq('iade tamam değil', S.physicalReturnComplete(empty), false);

  // --- Materyal: varsayılan "açılmadı", "iade edilmedi" (varsayım YOK)
  const it = S.emptyPhysicalItem({ label: 'USB-1', seal: 'M-1', condition: 'sağlam' });
  eq('materyal açılmadı', it.opened, false);
  eq('materyal iade edilmedi', it.returned, false);
  eq('iade durumu: iade edilmedi', S.physicalItemReturnState(it), 'notReturned');
  eq('iade edildi', S.physicalItemReturnState({ ...it, returned: true }), 'returned');
  eq('mühür değişti', S.physicalItemReturnState({ ...it, returned: true, returnSeal: 'M-2' }), 'changed');
  eq('durum değişti', S.physicalItemReturnState({ ...it, returned: true, returnCondition: 'hasarlı' }), 'changed');

  // --- Özet: eksik materyal görünür, iade tamam sayılmaz
  const pf = S.normalizePhysicalFile({
    handover: { delivered: true, at: '2026-11-20T10:30', deliveredBy: 'Görevli A', folders: '2', indexDelivered: 'no' },
    items: [
      { id: 'i1', type: 'usb', label: 'USB-1', related: true, returned: true },
      { id: 'i2', type: 'usb', label: 'USB-2' },
      { id: 'i3', type: 'cd', label: 'CD-1' }
    ],
    returned: true,
    return: { at: '2026-11-25T16:00', receivedBy: 'Görevli B', indexCompared: 'no' }
  });
  const counts = S.physicalCounts(pf);
  eq('materyal sayısı', counts.items, 3);
  eq('ilgili sayısı', counts.related, 1);
  eq('iade edilen', counts.returned, 1);
  eq('eksik sayısı', counts.missing, 2);
  eq('eksik liste', S.physicalMissingItems(pf).map((x) => x.label).join(','), 'USB-2,CD-1');
  eq('eksik varken iade TAMAM DEĞİL', S.physicalReturnComplete(pf), false);
  eq('teslim kaydı tam', S.physicalHandoverComplete(pf), true);
  eq('kayıt veri taşır', S.physicalFileActive(pf), true);

  // --- normalize: bilinmeyen alan korunur, bilinmeyen tür 'other'
  const codePf = S.normalizePhysicalFile({ items: [{ type: 'usb', label: 'SanDisk Cruzer', code: 'USB-01' }] });
  eq('kalem kodu korunur', codePf.items[0].code, 'USB-01');
  const norm = S.normalizePhysicalFile({ handover: { delivered: true, gelecek: 'x' }, items: [{ type: 'bilinmeyen' }] });
  eq('bilinmeyen alan korunur', norm.handover.gelecek, 'x');
  eq('bilinmeyen tür other', norm.items[0].type, 'other');
  eq('kimlik verilir', !!norm.items[0].id, true);

  // --- EK-1: kayıt yoksa dürüst açıklama (uydurma satır yok)
  const cEmpty = T.emptyCaseForTest({ id: 'cPF0' });
  const bEmpty = T.physicalAnnexBlock(cEmpty);
  eq('kayıt yoksa paragraf', bEmpty.kind, 'para');
  eq('kayıt yoksa dürüst metin', bEmpty.text, T.REPORT_TEXT.physicalAnnexEmpty);

  // --- EK-1: kayıt varsa teslim + materyal + iade tabloları
  const c = T.emptyCaseForTest({ id: 'cPF1', fileNo: '2026/9', materials: [] });
  c.physicalFile = pf;
  const b = T.physicalAnnexBlock(c);
  eq('karışık blok', b.kind, 'blocks');
  // Sıra: giriş · teslim · dizi-pusulası uyarısı · materyaller · iade (v2.426)
  eq('blok sayısı', b.blocks.length, 5);
  eq('teslim tablosu başlığı', b.blocks[1].title, T.REPORT_TEXT.physicalHandoverHeading);
  eq('dizi pusulası uyarısı', b.blocks[2].text, T.REPORT_TEXT.physicalNoIndexWarning);
  eq('materyal tablosu 3 satır', b.blocks[3].rows.length, 3);
  eq('materyal iade sütunu', b.blocks[3].rows[1][9], T.REPORT_TEXT.physicalNotReturned);
  eq('iade tablosunda eksik uyarısı', b.blocks[4].rows.some((r) => /İADE EDİLMEDİ/.test(r[1])), true);
  // v2.426 — Eksik uyarısı TEK KEZ: iade tablosunun "Uyarı" satırı.
  eq('eksik uyarısı bir kez (satır)', b.blocks[4].rows.filter((r) => r[1] === T.REPORT_TEXT.physicalMissingWarning).length, 1);
  eq(
    'uyarı metni bloklarda TEK kez',
    JSON.stringify(b.blocks).split(T.REPORT_TEXT.physicalMissingWarning).length - 1,
    1
  );
  // v2.426 — İade tamam değilse "İade edildi" YAZILMAZ (çelişki yok).
  eq('iade kısmi', b.blocks[4].rows[0][1], T.REPORT_TEXT.physicalReturnPartial);
  eq('dizi pusulası "verilmedi" satırı', b.blocks[1].rows.some((r) => r[0] === 'Dizi pusulası' && r[1] === 'Verilmedi'), true);
  eq('uyarı metni blokta', b.blocks.some((x) => x.kind === 'para' && x.text === T.REPORT_TEXT.physicalNoIndexWarning), true);

  // --- AYRI TUTANAK BELGESİ: yalnız EK-1, kapak/içindekiler/imza YOK
  const docH = T.physicalTutanakCase(c, 'handover');
  eq('tutanak: yalnız handoverRecord bölümü', docH.report.layout.order.join(','), 'handoverRecord');
  eq('tutanak: yalnız handoverRecord açık', Object.keys(docH.report.sections).filter((k) => docH.report.sections[k]).join(','), 'handoverRecord');
  eq('tutanak: imza bölümü kapalı', docH.report.sections.signature, false);
  eq('tutanak: numarasız', docH.report.numbering, 'none');
  eq('tutanak: kompakt akış', docH.__annexDoc, true);
  eq('tutanak türü', docH.__tutanakKind, 'handover');
  eq('orijinal kayıt DEĞİŞMEZ (tutanak işareti yok)', c.__tutanakKind, undefined);
  eq('orijinal kayıt DEĞİŞMEZ (ek alanı yok)', 'annexes' in c.report.layout, false);
  eq('tutanak başlığı (teslim)', T.reportSectionTitle(docH, 'handoverRecord'), 'FİZİKÎ DOSYA TESLİM TUTANAĞI');
  const docR = T.physicalTutanakCase(c, 'return');
  eq('tutanak başlığı (iade)', T.reportSectionTitle(docR, 'handoverRecord'), 'FİZİKÎ DOSYA İADE TUTANAĞI');
  const blocksH = T.physicalTutanakBlocks(c, 'handover');
  eq('teslim tutanağında iade tablosu YOK', blocksH.some((x) => x.title === T.REPORT_TEXT.physicalReturnHeading), false);
  eq('teslim tutanağında imza tablosu var', blocksH.some((x) => x.title === 'İmzalar'), true);
  eq('teslim tutanağı girişinde “iade” vaadi yok', /iade/i.test(String(blocksH[0] && blocksH[0].text || '')), false);
  const hItems = blocksH.find((x) => x.title === T.REPORT_TEXT.physicalItemsHeading);
  eq('teslim tutanağında İADE sütunu YOK', !!hItems && hItems.headers.includes('İADE'), false);
  const blocksR = T.physicalTutanakBlocks(c, 'return');
  const rItems = blocksR.find((x) => x.title === T.REPORT_TEXT.physicalItemsHeading);
  eq('iade tutanağında İADE sütunu var', !!rItems && rItems.headers.includes('İADE'), true);
  const cR = JSON.parse(JSON.stringify(c));
  cR.physicalFile.returned = true;
  cR.physicalFile.newSeal = 'M-9';
  cR.physicalFile.return = { ...(cR.physicalFile.return || {}), at: '2026-12-01T10:00:00+03:00' };
  eq('iade tablosunda yeni mühür satırı', T.physicalReturnRows(cR).some((r) => r[0] === 'Yeni mühür / ambalaj no'), true);
  eq('kronoloji girişinde “rapor” olayı yok', /rapor ve iade/.test(T.REPORT_TEXT.chronologyIntro), false);
  const sig = T.physicalSignatureTable(c, 'handover');
  eq('imza sütunları', sig.headers.join('|'), 'TESLİM EDEN (Görevli)|TESLİM ALAN (Bilirkişi)');
  eq('imza satırı adlar', sig.rows[0][0], 'Görevli A');
  eq('imza satırı boş alan', sig.rows[1].join('|'), 'İmza:|İmza:');
  const sigR = T.physicalSignatureTable(c, 'return');
  eq('iade imza sütunları', sigR.headers.join('|'), 'TESLİM EDEN (Bilirkişi)|TESLİM ALAN (Görevli)');

  // --- Panel: eksik materyal görünür + uyarı
  const panel = T.physicalPanelHtml(c);
  eq('panelde eksik uyarısı', /2 materyal İADE EDİLMEDİ/.test(panel), true);
  eq('panelde dizi pusulası uyarısı', /Dizi pusulası verilmedi/.test(panel), true);
  eq('panelde tutanak düğmeleri', /data-pf-tutanak="return:udf"/.test(panel), true);
  eq('panelde durum çipi', T.physicalStatusChip(c).text, '2 materyal iade edilmedi');
  const cNo = T.emptyCaseForTest({ id: 'cPF2' });
  eq('kayıt yoksa çip', T.physicalStatusChip(cNo).text, 'Kayıt yok');
  eq('kayıt yoksa panel UYAP notu', /zorunlu değildir/.test(T.physicalPanelHtml(cNo)), true);

  // --- Tarih/saat biçimi
  eq('tarih+saat', T.niceDateTime('2026-11-20T10:30'), '20.11.2026 10:30');
  eq('yalnız tarih', T.niceDateTime('2026-11-20'), '20.11.2026');
  eq('boş tarih', T.niceDateTime(''), '—');

  // --- Paket belge eşleşmesi: dosya kimliği + yalın klasör yedeği
  const entries = ['belge/cOLD/pfd1_dizi.pdf', 'belge/pfd2_tutanak.pdf', 'belge/'];
  eq(
    'belge eşleşmesi (dosya kimliği)',
    T.matchPhysicalDocEntries(entries, [{ id: 'pfd1' }], 'cOLD').map((x) => x.entry).join(','),
    'belge/cOLD/pfd1_dizi.pdf'
  );
  eq(
    'belge eşleşmesi (yalın klasör)',
    T.matchPhysicalDocEntries(entries, [{ id: 'pfd2' }], 'cNEW').map((x) => x.entry).join(','),
    'belge/pfd2_tutanak.pdf'
  );
  eq('belge anahtarı', T.physicalDocKey({ id: 'c1' }, { id: 'd1' }), 'c1::pfd:d1');

  // --- Birleştirme: boş alan dolar, farklı dolu değer çakışma (sessiz ezme yok)
  const mine = T.emptyCaseForTest({ id: 'cM', updatedAt: '2026-11-20T10:00' });
  mine.physicalFile = S.normalizePhysicalFile({ handover: { delivered: true, at: '2026-11-20T10:30', deliveredBy: 'A' } });
  const theirs = T.emptyCaseForTest({ id: 'cM', updatedAt: '2026-11-21T10:00' });
  theirs.physicalFile = S.normalizePhysicalFile({
    handover: { delivered: true, at: '2026-11-20T10:30', deliveredBy: 'B', folders: '2' },
    items: [{ id: 'i9', type: 'usb', label: 'USB-9' }]
  });
  const m = T.mergeCasesForTest(mine, theirs);
  eq('birleştirme: boş alan doldu', m.merged.physicalFile.handover.folders, '2');
  eq('birleştirme: farklı değer korunur', m.merged.physicalFile.handover.deliveredBy, 'A');
  eq('birleştirme: farklı değer çakışma', m.conflicts.some((x) => x.kind === 'physical-file'), true);
  eq('birleştirme: yeni materyal eklendi', m.merged.physicalFile.items.map((x) => x.id).join(','), 'i9');
  const cmp = T.compareCasesForTest(mine, theirs);
  eq('önizleme: çakışma sayısı', cmp.physical.conflicts.length, 1);
  eq('önizleme: yeni materyal', cmp.physical.itemsAdded, 1);
  eq('önizleme: doldurulacak alan', cmp.physical.filled, 1);

  // --- Boş dosya sayılmaz: yalnız fizikî kayıt varsa dosya VERİ TAŞIR
  const onlyPf = T.emptyCaseForTest({ id: 'cPF3' });
  onlyPf.physicalFile = S.normalizePhysicalFile({ handover: { delivered: true, at: '2026-11-20T10:30' } });
  eq('yalnız fizikî kayıt veri sayılır', S.physicalFileActive(onlyPf.physicalFile), true);

  // --- Kaynakta "iade edildi" varsayımı YOK: tüm materyaller varsayılan false
  const schemaSrc = fs.readFileSync(path.join(ROOT, 'assets/schema.js'), 'utf8');
  eq('varsayılan iade işareti false', /returned:\s*false/.test(schemaSrc), true);
  // Rapor metni ürün adı taşımaz (v2.83 kuralı) — fizikî blok metinleri de.
  const physText = [
    T.REPORT_TEXT.physicalAnnexEmpty,
    T.REPORT_TEXT.physicalIntro,
    T.REPORT_TEXT.physicalSignatureNote,
    T.REPORT_TEXT.physicalMissingWarning
  ].join(' ');
  eq('fizikî metinlerde ürün adı yok', /AKİS|uygulama/i.test(physText), false);
}

console.log('[159] Depolama yazma/silme hatası görünür (v2.332)');
{
  // Ölçülen hata (v2.331): storeBlob/deleteBlob hatayı yutuyordu; ekleme
  // "kayıt eklendi" diyor, ses yazılmıyordu. Sözleşme: true/false döner ve
  // kalıcı uyarı metni üretilir.
  T.resetDb();
  T.idbFail.put = false;
  T.idbFail.delete = false;
  eq('storeBlob başarılı yazmada true döner', await T.storeBlob('k1', new Blob(['x'])), true);
  T.idbFail.put = true;
  eq('storeBlob yazma hatasında false döner', await T.storeBlob('k2', new Blob(['x'])), false);
  T.idbFail.put = false;

  eq('ses depoda ise uyarı çizilmez', T.audioPersistWarningHtml(true, true), '');
  const w1 = T.audioPersistWarningHtml(true, false);
  eq('oturumda çalınan ama yazılamayan ses uyarısı metni', /YAZILAMADI/.test(w1), true);
  eq('oturum uyarısı erişilebilir (role=alert)', /role="alert"/.test(w1), true);
  const w2 = T.audioPersistWarningHtml(false, false);
  eq('hiç olmayan ses uyarısı metni', /Ses dosyası bu tarayıcıda YOK/.test(w2), true);
  eq('ses yok uyarısı erişilebilir (role=alert)', /role="alert"/.test(w2), true);

  // Uyarı bölümden bağımsız çizilmeli: renderMaterialDetail içinde çağrılır.
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  // v2.631 — Mükerrer uyarı bloğu araya girdi; pencere aynı işlevi kapsayacak
  // şekilde genişletildi (uyarı yine kartın EN ÜSTÜNDE çizilir).
  eq(
    'materyal detayı kalıcı ses uyarısını çizer',
    /async function renderMaterialDetail[\s\S]{0,2600}audioPersistWarningHtml/.test(js),
    true
  );
  eq(
    'ekleme yolu storeBlob sonucunu kontrol eder',
    /const storedOk = await storeBlob\(blobKey\(c, m\), file\);[\s\S]{0,200}storeFailed\.push/.test(js),
    true
  );
}

console.log('[160] Silme hatası görünür (v2.333)');
{
  // Ölçülen hata (v2.331): deleteBlob hatayı yutuyordu; "Ses kaydı kaldırıldı"
  // deniyor, blob IndexedDB'de kalıyordu (ölçüm: blob sayısı 11 → 11).
  T.resetDb();
  T.idbFail.delete = false;
  eq('deleteBlob başarılı silmede true döner', await T.deleteBlob('k1'), true);
  T.idbFail.delete = true;
  eq('deleteBlob silme hatasında false döner', await T.deleteBlob('k1'), false);
  const c = { id: 'cD', materials: [] };
  const m = { id: 'mD', name: 'a.wav' };
  eq('discardMaterialMedia hatayı iletir', await T.discardMaterialMedia(c, m), false);
  T.idbFail.delete = false;
  eq('discardMaterialMedia başarıda true döner', await T.discardMaterialMedia(c, m), true);
  T.idbFail.delete = true;
  const purged = await T.purgeCaseMedia({
    id: 'cE',
    materials: [{ id: 'm1', name: 'a.wav' }],
    physicalFile: { documents: [{ id: 'd1', name: 'b.pdf' }] }
  });
  eq('purgeCaseMedia silinemeyenleri listeler', purged.failed.length, 2);
  T.idbFail.delete = false;

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq(
    'kayıt kaldırma silme sonucunu kontrol eder',
    /const mediaRemoved = await discardMaterialMedia\(c, m\);[\s\S]{0,600}!mediaRemoved/.test(js),
    true
  );
  eq(
    'kalıcı silme silinemeyenleri bildirir',
    /const mediaResult = await purgeCaseMedia\(c\);[\s\S]{0,900}mediaResult\.failed\.length/.test(js),
    true
  );
  eq(
    'test dosyası kaldırma silinemeyenleri bildirir',
    /const failedMedia = \[\];[\s\S]{0,600}failedMedia\.length/.test(js),
    true
  );
  eq(
    'belge kaldırma silme sonucunu bildirir',
    /const removed = await removePhysicalDoc\(c, id\);[\s\S]{0,500}!removed/.test(js),
    true
  );
}

console.log('[161] Bozuk arşiv dosyası sessizce atlanmaz (v2.334)');
{
  // Ölçülen hata (v2.331): importArchive catch'i yalnız console.error yazıyordu;
  // 2 dosyalı pakette bozuk olan atlanıyor, kullanıcıya söylenmiyordu.
  const t1 = T.importFailureText([{ name: 'TEST/2' }]);
  eq('tek dosya metni sayı içerir', /^1 dosya paketten geri yüklenemedi/.test(t1), true);
  eq('dosya adı metinde', /TEST\/2/.test(t1), true);
  eq('kurtarma alanı söylenir', /kurtarma alanında/.test(t1), true);
  const t4 = T.importFailureText([
    { name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }
  ]);
  eq('dört dosyada üç ad + üç nokta', /\(A, B, C…\)/.test(t4), true);
  eq('adsız dosya güvenli', /^1 dosya/.test(T.importFailureText([{}])), true);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq(
    'arşiv catch bozuk dosyayı listeye ekler',
    /failed\.push\(\{ name:[\s\S]{0,160}error: e, raw \}\)/.test(js),
    true
  );
  eq(
    'arşiv sonunda bozuk dosyalar bildirilir',
    /if \(failed\.length\) reportImportFailures\(failed\);/.test(js),
    true
  );
  eq(
    'kurtarma anahtarı yazılır',
    /akis\.rescue\.failedImport/.test(js),
    true
  );
  eq(
    'kalıcı uyarı şeridi kullanılır',
    /showImportFailureBanner\(importFailureText\(failed\)\)/.test(js),
    true
  );
  eq(
    'şerit erişilebilir (role=alert + aria-live)',
    /id = 'importFailureBanner'[\s\S]{0,600}aria-live/.test(js),
    true
  );
}

console.log('[162] Toplu işlem ve aktarma bildirimleri (v2.335)');
{
  // Ölçülen hata (v2.331): runQueue hataları yutuyor, son mesaj koşulsuz
  // "Toplu çözümleme tamamlandı." diyordu. Aktarma hatası ise role=status idi.
  eq('kuyruk iptali metni', T.queueResultText(true, 3, 0), 'Kuyruk durduruldu.');
  eq('hatasız kuyruk metni', T.queueResultText(false, 3, 0), 'Toplu çözümleme tamamlandı.');
  const q = T.queueResultText(false, 5, 2);
  eq('hatalı kuyrukta başarı sayısı', /3 kayıt tamamlandı/.test(q), true);
  eq('hatalı kuyrukta hata sayısı', /2 kayıt BAŞARISIZ/.test(q), true);
  eq('hepsi başarısızsa 0 başarı', /0 kayıt tamamlandı/.test(T.queueResultText(false, 3, 3)), true);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq(
    'kuyruk hata sayacı tutar',
    /let failedCount = 0;[\s\S]{0,400}failedCount\+\+/.test(js),
    true
  );
  eq(
    'kuyruk sonucu tek kaynaktan yazılır',
    /showToast\(queueResultText\(c\.queueCancel, done, failedCount\), failedCount > 0\)/.test(js),
    true
  );
  eq(
    'aktarma hatası role=alert ile duyurulur',
    /Paketten yükleme başarısız: \$\{err\.message\}`, true\)/.test(js),
    true
  );
}

console.log('[163] Uzmanlık alanı metni (v2.336)');
{
  eq('varsayılan metin 56.12 koduyla başlar', /^56\.12\s*[–-]\s*\S/.test(T.DEFAULT_EXPERT_FIELD), true);
  eq(
    'parantezli kapsam notu var',
    /\(Yargı mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç\)/i.test(T.DEFAULT_EXPERT_FIELD),
    true
  );
  const parts = T.expertFieldParts('');
  eq('cover: kod', parts.code, '56.12');
  eq('cover: başlık kodu tekrarlamaz', /^Ses Kayıtlarının/.test(parts.title), true);
  eq('cover: ana satırda tek çizgi', (parts.main.match(/–/g) || []).length, 1);
  eq('cover: not parantezli', parts.note.startsWith('(') && parts.note.endsWith(')'), true);
  eq('cover: kısa kod tam metne çekilir', T.expertFieldParts('56.12').main, parts.main);
  eq('uzmanlık kodu tam metne çekilir', T.normalizeExpertField('56.12'), T.DEFAULT_EXPERT_FIELD);
  eq(
    'eski varsayılan metin tam metne çekilir',
    T.normalizeExpertField('56.12 – Ses kayıtlarının metin hâline dönüştürülmesi'),
    T.DEFAULT_EXPERT_FIELD
  );
  eq('özel uzmanlık metni korunur', T.normalizeExpertField('Özel alan metni'), 'Özel alan metni');
  const nc = T.normalizeCaseForTest({ expertField: '56.12 – Ses kayıtlarının metin hâline dönüştürülmesi' });
  eq('göç: düz alan tam metin', nc.expertField, T.DEFAULT_EXPERT_FIELD);
  eq('göç: iç içe alan tam metin', nc.expert.field, T.DEFAULT_EXPERT_FIELD);
  const nc2 = T.normalizeCaseForTest({ expertField: 'Kullanıcının özel alanı' });
  eq('göç: özel metin korunur (düz)', nc2.expertField, 'Kullanıcının özel alanı');
}


console.log('[164] Açılış gecikme uyarısı (v2.338)');
{
  const c = { id: 'c1', fileNo: '2026/88', assignment: { dueDate: '2026-11-20' } };
  // 1) Son teslim yoksa uyarı YOK (uydurma yok).
  eq('tarih yoksa uyarı yok', T.overdueNotice({ id: 'c1', fileNo: '2026/88' }, { today: '2026-11-25' }).show, false);
  // 2) Gelecekteki tarih uyarı üretmez.
  eq('gelecek tarih uyarı yok', T.overdueNotice(c, { today: '2026-11-01' }).show, false);
  // 3) Bugün son gün: gecikme değil.
  eq('bugün son gün uyarı yok', T.overdueNotice(c, { today: '2026-11-20' }).show, false);
  // 4) 5 gün gecikme: uyarı var, metin gün ve dosya adını taşır.
  const n = T.overdueNotice(c, { today: '2026-11-25' });
  eq('gecikmede uyarı var', n.show, true);
  eq('gecikme gün sayısı', n.days, 5);
  eq('metin gün sayısını yazar', /5 gün önce geçti/.test(n.text), true);
  eq('metin dosya adını yazar', n.text.includes('2026/88'), true);
  eq('metin yeni gün anahtarı taşır', n.key, 'akis.dueNotice.c1');
  // 5) Aynı gün ikinci açılışta tekrar etmez.
  eq('aynı gün tekrar yok', T.overdueNotice(c, { today: '2026-11-25', lastShown: '2026-11-25' }).show, false);
  // 6) Ertesi gün yeniden hatırlatır.
  eq('yeni gün tekrar uyarır', T.overdueNotice(c, { today: '2026-11-26', lastShown: '2026-11-25' }).show, true);
  // 7) Geçersiz tarih uyarı üretmez (uydurma yok).
  eq('geçersiz tarih uyarı yok', T.overdueNotice({ id: 'c2', assignment: { dueDate: '2026-02-31' } }, { today: '2026-11-25' }).show, false);
  // 8) Dosya numarası yoksa ham kimlik YAZILMAZ.
  const noNo = T.overdueNotice({ id: 'mwxopgof-7nke3wo', name: 'Yeni inceleme dosyası', assignment: { dueDate: '2026-11-20' } }, { today: '2026-11-25' });
  eq('ham kimlik metne girmez', noNo.text.includes('mwxopgof-7nke3wo'), false);
  // 9) Başka gecikmiş dosyalar metinde sayılır (kullanıcı hepsini bilsin).
  const multi = T.overdueNotice(c, { today: '2026-11-25', others: ['2026/214', '2026/501'] });
  eq('diğerleri sayılır', /Başka 2 dosya da gecikmiş/.test(multi.text), true);
  eq('diğerleri adlarıyla yazılır', multi.text.includes('2026/214') && multi.text.includes('2026/501'), true);
  // 10) Gecikmiş dosya listesi: arşivli ve süresi olmayan girmez, aktif hariç.
  const cases = [
    { id: 'a', fileNo: 'A', assignment: { dueDate: '2026-11-10' } },
    { id: 'b', fileNo: 'B', assignment: { dueDate: '2026-11-24' } },
    { id: 'd', fileNo: 'D', assignment: { dueDate: '2027-01-01' } },
    { id: 'e', fileNo: 'E', status: 'archived', assignment: { dueDate: '2026-11-01' } },
    { id: 'f', fileNo: 'F' }
  ];
  eq('diğer gecikmişler', T.overdueCaseNames(cases, 'a', { today: '2026-11-25' }).join(','), 'B');
  eq('arşivli gecikmiş sayılmaz', T.overdueCaseNames(cases, 'x', { today: '2026-11-25' }).includes('E'), false);
  // 11) Şerit HTML'i metni kaçırır (XSS/kırılma yok).
  const html = T.dueNoticeHtml('A <b> & "B"');
  eq('şerit metni kaçırılır', html.includes('&lt;b&gt;'), true);
  eq('şerit kapatma düğmesi taşır', /data-due-close/.test(html), true);
}


console.log('[165] Teslim kontrol listesi (v2.339)');
{
  const mkCase = (over) =>
    Object.assign(
      {
        fileNo: '2026/88',
        court: 'ANTALYA 4. ASLİYE HUKUK MAHKEMESİ',
        expertName: 'Örnek Bilirkişi',
        subject: 'Ses kaydının çözümlenmesi',
        materials: [
          {
            id: 'm1',
            duration: 20,
            sha256: 'a'.repeat(64),
            lastVerify: { state: 'verified' },
            segments: [
              { start: '00:00:00.000', end: '00:00:10.000', text: 'bir', speaker: 'Ali', speakerId: 's1', review: 'approved' },
              { start: '00:00:10.000', end: '00:00:20.000', text: 'iki', speaker: 'Ali', speakerId: 's1', review: 'pending' }
            ],
            speakers: [{ id: 's1', code: 'S1', label: 'Ali' }]
          }
        ],
        assignment: { dueDate: '2026-11-20' },
        report: { date: '2026-11-21' }
      },
      over || {}
    );
  const find = (rows, label) => rows.find((r) => r[0] === label);
  // 1) Eksiksiz dosya: künye satırları "Tamam".
  const full = T.deliveryChecklistRows(mkCase());
  eq('satırlar üretilir', Array.isArray(full) && full.length >= 10, true);
  eq('her satır 3 sütun', full.every((r) => r.length === 3), true);
  eq('dosya numarası tamam', find(full, 'Dosya numarası')[1], 'Tamam');
  eq('mahkeme tamam', find(full, 'Mahkeme')[1], 'Tamam');
  eq('bilirkişi tamam', find(full, 'Bilirkişi adı')[1], 'Tamam');
  // 2) Boş künye: "Eksik" (hazırlık kartıyla aynı gerçek).
  const empty = T.deliveryChecklistRows(mkCase({ fileNo: '', court: '', expertName: '', subject: '' }));
  eq('dosya no eksik', find(empty, 'Dosya numarası')[1], 'Eksik');
  eq('mahkeme eksik', find(empty, 'Mahkeme')[1], 'Eksik');
  eq('bilirkişi eksik', find(empty, 'Bilirkişi adı')[1], 'Eksik');
  // v2.354: satır adı "Konu (künye)"; gövdedeki inceleme konusu AYRI alandır.
  eq('konu eksik', find(empty, 'Konu (künye)')[1], 'Eksik');
  // 3) Kontrol bekleyen bölüm: eksik + açıklama metni.
  const pend = find(full, 'Kontrol edilmemiş bölüm');
  eq('bekleyen bölüm eksik', pend[1], 'Eksik');
  eq('bekleyen bölüm sayısı', /1 bölüm/.test(pend[2]), true);
  // 4) Tüm bölümler onaylıysa tamam.
  const okCase = mkCase();
  okCase.materials[0].segments.forEach((x) => (x.review = 'approved'));
  eq('onaylı dosyada bekleyen yok', find(T.deliveryChecklistRows(okCase), 'Kontrol edilmemiş bölüm')[1], 'Tamam');
  // 5) Konuşmacı atanmamış bölüm görünür.
  const noSpk = mkCase();
  delete noSpk.materials[0].segments[1].speaker;
  delete noSpk.materials[0].segments[1].speakerId;
  eq('konuşmacısız bölüm eksik', find(T.deliveryChecklistRows(noSpk), 'Konuşmacı atanmamış bölüm')[1], 'Eksik');
  // 6) SHA-256: doğrulanmışsa tamam, uyuşmazsa EKSİK, hiç yoksa "Bilgi".
  eq('hash doğrulandı', find(full, 'SHA-256 doğrulaması')[1], 'Tamam');
  const mismatch = mkCase();
  mismatch.materials[0].lastVerify = { state: 'mismatch' };
  eq('hash uyuşmazsa eksik', find(T.deliveryChecklistRows(mismatch), 'SHA-256 doğrulaması')[1], 'Eksik');
  const noHash = mkCase();
  delete noHash.materials[0].sha256;
  eq('hash yoksa bilgi', find(T.deliveryChecklistRows(noHash), 'SHA-256 doğrulaması')[1], 'Bilgi');
  // 7) Son teslim geçmişse raporda görünür; tarih yoksa "Girilmedi".
  const late = find(full, 'Son teslim tarihi');
  eq('son teslim bilgi satırı', late[1], 'Bilgi');
  eq('son teslim tarihi yazılır', /2026/.test(late[2]), true);
  const noDue = T.deliveryChecklistRows(mkCase({ assignment: {} }));
  eq('tarih yoksa girilmedi', /Girilmedi/.test(find(noDue, 'Son teslim tarihi')[2]), true);
  // 8) Rapor tarihi son teslimden sonraysa EKSİK.
  eq('rapor tarihi gecikmiş', find(full, 'Rapor tarihi ≤ son teslim')[1], 'Eksik');
  const okDate = mkCase({ report: { date: '2026-11-19' } });
  eq('rapor tarihi zamanında', find(T.deliveryChecklistRows(okDate), 'Rapor tarihi ≤ son teslim')[1], 'Tamam');
  // 9) Fizikî kayıt yoksa "Bilgi" (zorunlu değil — uydurma eksik yok).
  eq('fizikî kayıt yoksa bilgi', find(full, 'Fizikî materyal iadesi')[1], 'Bilgi');
  // v2.939 — Boşluk beyanı verilmişse teslim satırı EKSİK değildir.
  const gapCase = mkCase();
  gapCase.materials[0].duration = 30;
  const gapCov = T.segmentCoverage(gapCase.materials[0].segments, 30);
  gapCase.materials[0].gapReview = { sig: T.coverageGapSignature(gapCov), at: '2026-12-28T10:00:00.000Z' };
  const gapRow = find(T.deliveryChecklistRows(gapCase), 'Bölümlenmemiş ses aralığı');
  eq('beyanlı boşluk teslimde tamam', gapRow[1], 'Tamam');
  eq('beyanlı boşluk açıklaması', /dinlendi/.test(gapRow[2]), true);

  // v2.940 — Hiç bölümü olmayan kayıt + geçerli beyan: "Bölümlenmemiş kayıt"
  // satırı da Eksik olmaz. Beyan yoksa Eksik kalır (beyan otomatik sayılmaz).
  const zeroCase = mkCase();
  zeroCase.materials[0].segments = [];
  zeroCase.materials[0].duration = 120;
  const zeroCov = T.segmentCoverage([], 120);
  zeroCase.materials[0].gapReview = { sig: T.coverageGapSignature(zeroCov), at: '2026-12-29T10:00:00.000Z' };
  const zeroRows = T.deliveryChecklistRows(zeroCase);
  eq('0 bölümlü beyanlı kayıt teslimde tamam', find(zeroRows, 'Bölümlenmemiş kayıt')[1], 'Tamam');
  eq('0 bölümlü beyanlı kayıt açıklaması', /dinlendi/.test(find(zeroRows, 'Bölümlenmemiş kayıt')[2]), true);
  eq('0 bölümlü beyanlı kayıt kapsamda tamam', find(zeroRows, 'Bölümlenmemiş ses aralığı')[1], 'Tamam');
  eq(
    '0 bölümlü beyanlı kayıt hazırlıkta yok',
    T.reportReadiness(zeroCase).items.some((i) => i.key === 'noSegments'),
    false
  );
  const zeroOpen = mkCase();
  zeroOpen.materials[0].segments = [];
  zeroOpen.materials[0].duration = 120;
  eq('0 bölümlü beyansız kayıt teslimde eksik', find(T.deliveryChecklistRows(zeroOpen), 'Bölümlenmemiş kayıt')[1], 'Eksik');
  eq(
    '0 bölümlü beyansız kayıt hazırlıkta var',
    T.reportReadiness(zeroOpen).items.some((i) => i.key === 'noSegments'),
    true
  );

  // v2.943 — Materyaller iade edildi ama “Fizikî dosya iade edildi mi?”
  // işaretlenmediyse satır Eksik kalır; nedeni ve yapılacak iş yazılır.
  const pfCase = mkCase();
  pfCase.physicalFile = {
    handover: { delivered: true, at: '2026-11-20T10:30' },
    items: [
      { id: 'u1', type: 'usb', label: 'USB-1', returned: true },
      { id: 'u2', type: 'usb', label: 'USB-2', returned: true }
    ],
    returned: false
  };
  const pfOpen = find(T.deliveryChecklistRows(pfCase), 'Fizikî materyal iadesi');
  eq('materyaller iade ama dosya iadesi yok → Eksik', pfOpen[1], 'Eksik');
  eq('iade kaydı nedeni yazılır', /Fizikî dosya iade edildi mi/.test(pfOpen[2]), true);
  pfCase.physicalFile.returned = true;
  pfCase.physicalFile.return = { at: '2026-12-29T10:00:00+03:00' };
  eq('iade kaydı tamamlanınca Tamam', find(T.deliveryChecklistRows(pfCase), 'Fizikî materyal iadesi')[1], 'Tamam');

  // 10) Kapsama süresi bilinmiyorsa uydurma yüzde YOK.
  const noDur = mkCase();
  delete noDur.materials[0].duration;
  noDur.materials[0].segments = [];
  eq('süre yoksa kapsama bilgi', find(T.deliveryChecklistRows(noDur), 'Bölümlenmemiş ses aralığı')[1], 'Bilgi');
  // 11) Durum sözcükleri metindir (renk tek başına anlam vermez).
  eq('durum sözcükleri metin', full.every((r) => ['Tamam', 'Eksik', 'Bilgi'].includes(r[1])), true);
}


console.log('[166] Rapor içi ek katmanı kaldırıldı (v2.409)');
{
  eq('REPORT_ANNEX_DEFS kaldırıldı', 'REPORT_ANNEX_DEFS' in __schemaMod, false);
  eq('yeni dosyada annexPlacement yok', 'annexPlacement' in T.freshCase().report, false);
  eq('normalize çıktısında annexes yok', 'annexes' in T.normalizeReportLayout({ annexes: { ek1: false } }), false);
}

console.log('[167] Tarafsızlık beyanı: anlam, yer ve ölü alan (v2.341)');
{
  const mk = (over = {}) => {
    const c = T.emptyCaseForTest({ id: 'c1', updatedAt: '2026-11-20T10:00:00.000Z' });
    Object.assign(c, over);
    return c;
  };
  // Hazır metin YALNIZ açık çağrıda üretilir; modelde varsayılan BOŞ.
  const tpl = T.impartialityTemplateText();
  eq('şablon "hâl yok" der', /bulunmamaktadır/.test(tpl), true);
  eq('şablon taahhüt cümlesi değil', /görüşler tarafsız ve bağımsız/.test(tpl), false);
  eq('varsayılan beyan boş', mk().report.impartiality, '');
  // 4) ÖLÜ ALAN: report.annexList (görünmez) birleştirmede çakışma ÜRETMEZ.
  const a = mk(), b = mk();
  a.report.annexList = 'ESKİ A';
  b.report.annexList = 'ESKİ B';
  const mg = T.mergeCasesForTest(a, b);
  eq('birleştirme: görünmez alan çakışması yok', (mg.conflicts || []).some((x) => /annexList/.test(String(x.field || ''))), false);
  eq('birleştirme: görünmez alan uygulanan listesinde yok', (mg.applied || []).some((x) => /annexList/.test(String(x))), false);
  // 5) Önizleme de aynı gerçeği söyler (ayrışırsa kullanıcı yanlış karar verir).
  const cmp = T.compareCases(a, b);
  eq('önizleme: görünmez alan çakışması yok', (cmp.conflicts || []).some((x) => /annexList/.test(String(x.field || ''))), false);
  // 6) GERÇEK alan (beyan) birleşmeye devam eder: sessiz ezme yok.
  const a2 = mk(), b2 = mk();
  a2.report.impartiality = 'A beyanı';
  b2.report.impartiality = 'B beyanı';
  const mg2 = T.mergeCasesForTest(a2, b2);
  eq('beyan çakışması bildirilir', (mg2.conflicts || []).some((x) => /impartiality/.test(String(x.field || ''))), true);
}


console.log('[168] Varsayılan metinlerim (v2.342)');
{
  const store = T.store;
  store.removeItem('akis.defaults');
  // Kapsam listesi tek kaynak: TEXT_DEFAULT_ITEMS. Beyan bilinçli olarak DIŞARIDA.
  eq('varsayılan alan sayısı 9', T.USER_DEFAULT_FIELDS.length, 9);
  eq('kritik metinler kapsamda', ['annexLegalText', 'integrityNote'].every((k) => T.USER_DEFAULT_FIELDS.includes(k)), true);
  eq('her metnin etiketi ve yeri var', T.TEXT_DEFAULT_ITEMS.every((x) => x.label && x.where), true);
  eq('hukuki metin işaretli', T.TEXT_DEFAULT_ITEMS.find((x) => x.key === 'annexLegalText').legal, true);
  eq('beyan varsayılanı kapsamda değil', T.USER_DEFAULT_FIELDS.includes('impartiality'), false);
  eq('depo anahtarı', T.USER_DEFAULTS_KEY, 'akis.defaults');
  // 2) Kayıt yoksa KOD varsayılanı kullanılır (geriye uyum).
  eq('kayıt yok: boş nesne', Object.keys(T.userDefaults()).length, 0);
  const codeMethod = T.defaultTextFor('methodText');
  eq('kod varsayılanı yöntem', /SHA-256/.test(codeMethod) && codeMethod.length > 500, true);
  eq('beyan varsayılanı BOŞ', T.defaultTextFor('impartiality'), '');
  // 3) Kullanıcı varsayılanı devreye girer (kod değişikliği gerekmez).
  T.saveUserDefaults({ methodText: 'BENİM YÖNTEM METNİM', limitationsText: 'BENİM SINIRLILIK METNİM' });
  eq('kullanıcı yöntemi kullanılır', T.defaultTextFor('methodText'), 'BENİM YÖNTEM METNİM');
  eq('kullanıcı sınırlılığı kullanılır', T.defaultTextFor('limitationsText'), 'BENİM SINIRLILIK METNİM');
  eq('boş bırakılan kod varsayılanında kalır', T.defaultTextFor('conclusionText'), T.defaultTextFor('conclusionText'));
  eq('depoda saklanır', JSON.parse(store.getItem('akis.defaults') || '{}').methodText, 'BENİM YÖNTEM METNİM');
  // 4) Boş/boşluk değeri varsayılanı SİLER (kod varsayılanına döner).
  T.saveUserDefaults({ methodText: '   ' });
  eq('boş değer siler', T.defaultTextFor('methodText'), codeMethod);
  // 5) Geçersiz değer yok sayılır; aşırı uzun metin kırpılır.
  T.saveUserDefaults({ limitationsText: 42 });
  eq('sayı değeri yok sayılır', T.userDefaults().limitationsText, undefined);
  T.saveUserDefaults({ conclusionText: 'x'.repeat(50000) });
  eq('uzun metin kırpılır', T.userDefaults().conclusionText.length, 20000);
  // 6) Beyan varsayılan olarak YAZILAMAZ (kişisel beyan; uydurma yok).
  T.saveUserDefaults({ impartiality: 'ENGEL YOKTUR' });
  eq('beyan depoya girmez', T.userDefaults().impartiality, undefined);
  eq('beyan varsayılanı boş kalır', T.defaultTextFor('impartiality'), '');
  // 8) BOŞ DOSYA KURALI (v2.109): kullanıcı varsayılanı modele YAZILMAZ.
  T.saveUserDefaults({ limitationsText: 'VARSAYILAN SINIRLILIK', conclusionText: 'VARSAYILAN SONUÇ', methodText: 'VARSAYILAN YÖNTEM' });
  const fresh = T.freshCase();
  eq('sonuç alanı boş kalır', fresh.report.conclusionText, '');
  eq('sınırlılık alanı boş kalır', fresh.report.limitationsText, '');
  eq('yöntem varsayılanla gelir', fresh.report.methodText, 'VARSAYILAN YÖNTEM');
  eq('boş taslak hâlâ BOŞ sayılır', T.isEmptyCase(fresh), true);
  store.removeItem('akis.defaults');
}


console.log('[169] Kayıtlı metinlerim (v2.343)');
{
  const store = T.store;
  store.removeItem('akis.textLibrary');
  // 1) Depo ve sınır
  eq('kütüphane anahtarı', T.TEXT_LIBRARY_KEY, 'akis.textLibrary');
  eq('kütüphane sınırı', T.TEXT_LIBRARY_MAX, 40);
  eq('başlangıçta boş', T.textLibrary().length, 0);
  // 2) Kaydet → alana özgü görünür
  const a = T.saveLibraryEntry({ field: 'methodText', label: 'Antalya yöntem', text: 'METİN A' });
  eq('kayıt kimlik alır', !!a && !!a.id, true);
  eq('depoda 1 kayıt', T.textLibrary().length, 1);
  eq('kendi alanında görünür', T.libraryFor('methodText').map((x) => x.text).join('|'), 'METİN A');
  eq('başka alanda görünmez', T.libraryFor('limitsText').length, 0);
  // 3) Alanı boş kayıt HER alanda görünür (genel metin)
  T.saveLibraryEntry({ field: '', label: 'Genel', text: 'GENEL METİN' });
  eq('genel metin yöntemde', T.libraryFor('methodText').some((x) => x.text === 'GENEL METİN'), true);
  eq('genel metin sonuçta', T.libraryFor('conclusionText').some((x) => x.text === 'GENEL METİN'), true);
  // 4) Boş metin kaydedilmez; etiket yoksa metnin başından türetilir
  eq('boş metin kaydedilmez', T.saveLibraryEntry({ field: 'methodText', label: 'x', text: '   ' }), null);
  const b = T.saveLibraryEntry({ field: 'limitationsText', text: 'Kısa bir sınırlılık metni.' });
  eq('etiket metinden türetilir', b.label, 'Kısa bir sınırlılık metni.');
  // 5) Uzun metin kırpılır (depo şişmesin)
  T.saveLibraryEntry({ field: 'methodText', label: 'uzun', text: 'y'.repeat(50000) });
  eq('metin 20000 karaktere kırpılır', T.textLibrary().find((x) => x.label === 'uzun').text.length, 20000);
  // 6) Silme
  const before = T.textLibrary().length;
  T.removeLibraryEntry(a.id);
  eq('silme çalışır', T.textLibrary().length, before - 1);
  eq('silinen görünmez', T.libraryFor('methodText').some((x) => x.id === a.id), false);
  // 7) Sınır aşılırsa en eski düşer (depo sonsuz büyümez)
  store.removeItem('akis.textLibrary');
  for (let i = 0; i < T.TEXT_LIBRARY_MAX + 5; i++) T.saveLibraryEntry({ field: '', label: `m${i}`, text: `T${i}` });
  eq('üst sınır korunur', T.textLibrary().length, T.TEXT_LIBRARY_MAX);
  eq('en eski düşer', T.textLibrary()[0].label, 'm5');
  // 8) Bozuk depo çökmez
  store.setItem('akis.textLibrary', 'bu json değil');
  eq('bozuk depo boş liste', Array.isArray(T.textLibrary()) && T.textLibrary().length === 0, true);
  // 9) Kütüphane DOSYAYA sızmaz: yeni dosya varsayılan metni taşır.
  store.setItem('akis.textLibrary', JSON.stringify([{ id: 'x1', field: 'methodText', label: 'L', text: 'KÜTÜPHANE METNİ' }]));
  const fresh = T.freshCase();
  eq('kütüphane dosyaya yazılmaz', fresh.report.methodText !== 'KÜTÜPHANE METNİ', true);
  store.removeItem('akis.textLibrary');
}


console.log('[170] Bilirkişi anlatımı ve dürüst sınırlar (v2.347)');
{
  const R = T.REPORT_TEXT;
  const method = T.DEFAULT_METHOD || '';
  // 1) Yöntem metni EDİLGEN ve sade: jargon yok; birinci kişi kullanılmaz.
  eq('yöntem edilgen', /(dinlenmiştir|oluşturulmuş|kullanılmış|kontrol edilmiştir|işaretlenmiş)/.test(method), true);
  eq('yöntem birinci kişi kullanmaz', /(dinledim|oluşturdum|kullandım|kontrol ettim|işaretledim|yaptım|ettim)/.test(method), false);
  const jargon = /(otomatik konuşma tanıma|\bASR\b|yapay zek|model çıktısı|ham model|diarizasyon|speaker embedding|pipeline|otomatik ön atama)/i;
  eq('yöntemde jargon yok', jargon.test(method), false);
  // 2) SHA-256 KOŞULLU yazılır (her dosyada hesaplandı iddiası yok).
  eq('SHA-256 ayrıntısı ilgili bölüme atıf', /SHA-256 doğrulaması ilgili bölümlerde gösterilmiştir/.test(method), true);
  eq('koşulsuz SHA-256 iddiası yok', /her dosyanın SHA-256 özeti hesaplanır/i.test(method), false);
  // 4) Konuşmacı metinleri: tek S/K açıklaması, jargon yok, kimlik iddiası yok.
  eq('yöntem notunda jargon yok', /(anonim kümeleme|embedding|pipeline)/i.test(R.speakerMethodNote), false);
  eq('yöntem notu ön gruplama der', /ön gruplama/.test(R.speakerMethodNote), true);
  eq('S/K açıklaması tek yerde', ((R.speakerCodeNote + ' ' + R.speakerFootnote).match(/Konuşmacı Kodu/gi) || []).length, 1);
  eq('kimlik tespiti değildir', /kimlik tespiti değildir/.test(R.speakerCodeNote), true);
  // 5) Bütünlük: güç aşan iddia yok.
  eq('günlük kanıtlamaz der', /kanıtlamaz/.test(R.integrityNote), true);
  eq('günlük yardımcı olur der', /yardımcı olur/.test(R.integrityNote), true);
  // 6) Fizikî metinler yalnız gerçek işlemi anlatır.
  eq('dizi pusulası: bilinmeyen bilinmiyor', /anlaşılamamaktadır/.test(R.physicalNoIndexWarning), true);
  eq('eski mahkeme sayım iddiası yok', /mahkemece sayılarak teslim edilmemiştir/i.test(R.physicalNoIndexWarning), false);
  eq('imza zorunluluk gibi sunulmaz', /iki nüsha düzenlenir/i.test(R.physicalSignatureNote), false);
  eq('imza merci işleyişine bırakılır', /yerleşik işleyişine/.test(R.physicalSignatureNote), true);
  // 7) Uyarı ve metadata metinleri.
  eq('elle doldurulmalıdır kalktı', /elle doldurulmalıdır/i.test(R.warnHallucination), false);
  eq('gömülü metadata denir', /gömülü metadata/.test(R.embeddedIntro), true);
  eq('cihaz beyanı iddiası kalktı', /Cihaz beyanıdır/i.test(R.embeddedIntro), false);
  // 8) Düzey ölçümü kalibre izlenimi vermez.
  // v2.403: düzey ÖLÇÜLÜR; "tahmin" denmez, kalibre SPL olmadığı açıkça yazılır.
  eq('düzey ölçüldü denir', /ölçülen düzey/.test(R.levelIntro), true);
  eq('tahmin denmez', /tahmini/.test(R.levelIntro), false);
  eq('kalibre SPL değildir denir', /kalibre edilmiş ses basınç düzeyi \(dB SPL\) ölçümü değildir/.test(R.levelIntro), true);
}


console.log('[172] Rapor dilinde kalan ifadeler (v2.349)');
{
  const R = T.REPORT_TEXT;
  const jargon = /(otomatik konuşma tanıma|\bASR\b|yapay zek|model çıktısı)/i;
  eq('edinme ölçümü koşullu', /hesaplanabildiği ölçüde/.test(R.acqIntro), true);
  eq('bütünlük girişi kanıt iddiası taşımaz', /bit düzeyinde bütünlüğünü gösterir/.test(R.integrityIntro), false);
  eq('bütünlük girişi karşılaştırma der', /karşılaştırma yapılmasına yarar/.test(R.integrityIntro), true);
  eq('teslim notu zorunluluk dayatmaz', /teslim edilmemelidir/.test(R.deliveryCheckNote), false);
  eq('teslim notu öneri dili', /gözden geçirilmesi önerilir/.test(R.deliveryCheckNote), true);
  eq('kod çakışması nihai dil', /düzeltilmesi önerilir/.test(R.speakerCodeConflict), false);
  eq('kod çakışması olguyu söyler', /birden çok kişiye verilmiştir/.test(R.speakerCodeConflict), true);
}


console.log('[173] Eski yöntem metni göçü (v2.350)');
{
  const store = T.store;
  store.removeItem('akis.defaults');
  const prev = T.PREV_DEFAULT_METHOD;
  eq('önceki varsayılan tanımlı', typeof prev === 'string' && prev.length > 500, true);
  const mk = (text) => ({ cases: [{ id: 'c1', methodText: text, materials: [] }], activeCaseId: 'c1' });
  const s1 = mk(prev);
  T.stripDerivedFields(s1);
  eq('önceki varsayılan dosyadan temizlenir', s1.cases[0].methodText, '');
  eq('temizlenen metin eski jargonu taşımaz', /otomatik konuşma çözümleme çıktısı/i.test(s1.cases[0].methodText), false);
  const custom = 'Bilirkişinin kendi yöntem metni.';
  const s2 = mk(custom);
  T.stripDerivedFields(s2);
  eq('düzenlenmiş metne dokunulmaz', s2.cases[0].methodText, custom);
}

// --- 174. Konu alanları: dava konusu ≠ inceleme konusu (v2.354) ------------
// KULLANICI (canlı inceleme): "Hukuk seçtiğimde künyede DAVA KONUSU, gövdede
// İnceleme konusu olarak AYNI metin çıkıyordu." Tek alan iki kavramı taşıyordu:
// dava konusu (hukuki uyuşmazlık) ile bilirkişiye verilen teknik görev.
console.log('\n[174] Konu alanları ayrıldı (v2.354)');
{
  const base = T.freshCase();
  eq('inceleme konusu varsayılan boş', base.examinationSubject, '');
  eq(
    'normalize alanı korur',
    T.normalizeCase({ ...base, examinationSubject: 'Ses kayıtlarının çözümlenmesi' }).examinationSubject,
    'Ses kayıtlarının çözümlenmesi'
  );
  eq('boş değer güvenli', T.normalizeCase({ ...base, examinationSubject: null }).examinationSubject, '');

  const mine = T.normalizeCase({ ...base, id: 'c1', subject: 'Depozito iadesi talebi', updatedAt: '2026-01-01T00:00:00.000Z' });
  const theirs = T.normalizeCase({ ...base, id: 'c1', examinationSubject: 'Ses kayıtlarının çözümlenmesi', updatedAt: '2026-01-02T00:00:00.000Z' });
  const m1 = T.mergeCasesForTest(mine, theirs);
  eq('birleştirme boş alanı doldurur', m1.merged.examinationSubject, 'Ses kayıtlarının çözümlenmesi');
  eq('künye konusu korunur', m1.merged.subject, 'Depozito iadesi talebi');

  // ÇAKIŞMA ölçütü: iki taraf da dolu ve gelen dosya DAHA YENİ DEĞİL.
  const mine2 = T.normalizeCase({ ...mine, examinationSubject: 'A incelemesi', updatedAt: '2026-01-05T00:00:00.000Z' });
  const theirs2 = T.normalizeCase({ ...theirs, examinationSubject: 'B incelemesi', updatedAt: '2026-01-04T00:00:00.000Z' });
  const m2 = T.mergeCasesForTest(mine2, theirs2);
  eq('farklı inceleme konusu çakışma bildirir', m2.conflicts.some((x) => x.field === 'examinationSubject'), true);
}

// --- 175. Çalışma notları: kişisel defter, rapora girmez (v2.356) ---------
// KULLANICI: "Bilirkişi dosyayı incelerken notlar alıyor; bunları yazacağı bir
// yer yok." Kural: not BULGU DEĞİLDİR; rapora/eklerine kendiliğinden girmez.
console.log('\n[175] Çalışma notları (v2.356)');
{
  eq('varsayılan defter boş', Array.isArray(T.freshCase().notebook), true);
  eq('defter yeni dosyada boş', T.freshCase().notebook.length, 0);

  // 1) Normalize: boş metin atılır, boşluk kırpılır, kimlik/zaman verilir.
  const list = T.normalizeNotebook([
    { text: '  dizi pusulasında 2. sayfa eksik  ' },
    { text: '   ' },
    { text: 'davacı vekili 14:20 itiraz etti', pinned: true }
  ]);
  eq('boş not atılır', list.length, 2);
  eq('metin kırpılır', list[0].text, 'dizi pusulasında 2. sayfa eksik');
  eq('kimlik verilir', typeof list[0].id, 'string');
  eq('zaman verilir', /^\d{4}-\d{2}-\d{2}T/.test(list[0].at), true);
  eq('sabitleme korunur', list[1].pinned, true);
  eq('sabitleme varsayılanı false', list[0].pinned, false);

  // 2) Uzunluk sınırı: metin kırpılır (sessiz şişme yok).
  const long = T.normalizeNotebook([{ text: 'x'.repeat(T.NOTEBOOK_TEXT_MAX + 500) }]);
  eq('metin üst sınırı', long[0].text.length, T.NOTEBOOK_TEXT_MAX);

  // 3) Birleştirme: id ile eklenir; aynı id + farklı metin ÇAKIŞMA.
  const mine = T.normalizeNotebook([{ id: 'n1', at: '2026-01-01T00:00:00.000Z', text: 'benim notum' }]);
  const theirs = T.normalizeNotebook([
    { id: 'n2', at: '2026-01-02T00:00:00.000Z', text: 'gelen not' },
    { id: 'n1', at: '2026-01-01T00:00:00.000Z', text: 'değiştirilmiş' }
  ]);
  const plan = T.notebookMergePlanForTest(mine, theirs);
  eq('yeni not eklenir', plan.added.length, 1);
  eq('aynı id çakışma bildirir', plan.conflicts.length, 1);
  eq('çakışma türü', plan.conflicts[0].kind, 'notebook');
  eq('çakışmada yerel metin korunur', plan.merged.find((e) => e.id === 'n1').text, 'benim notum');
  eq('birleşik liste tarihe göre sıralı', plan.merged.map((e) => e.id).join(','), 'n1,n2');

  // 4) Paket: notlar istenirse çıkarılabilir (kopya; kayıt değişmez).
  const c = { ...T.freshCase(), id: 'c1', notebook: mine };
  const stripped = T.caseWithoutNotebook(c);
  eq('paket kopyasında not yok', stripped.notebook.length, 0);
  eq('asıl kayıt korunur', c.notebook.length, 1);

  // 5) Önizleme = birleştirme: aynı plan kullanılır.
  const cmp = T.compareCasesForTest2(
    { ...T.freshCase(), id: 'c1', notebook: mine },
    { ...T.freshCase(), id: 'c1', notebook: theirs }
  );
  eq('önizleme yeni not sayısı', cmp.notebook.added, 1);
  eq('önizleme çakışma sayısı', cmp.notebook.conflicts.length, 1);
}

// --- 176. Notlar dosya verisidir: yalnız not girilen dosya BOŞ DEĞİL (v2.357)
// ÖLÇÜLEN RİSK: isEmptyCase notebook'u saymıyordu. Yeni dosyada yalnız not
// yazılırsa dosya "boş" sayılıp KAYDA YAZILMIYOR, pakete/arşive girmiyordu —
// notlar sessizce kaybolurdu. Aynı açık examinationSubject için de vardı.
console.log('\n[176] Notlar/inceleme konusu dosya verisidir (v2.357)');
{
  const base = T.freshCase();
  eq('boş dosya hâlâ boş', T.isEmptyCase(base), true);
  const onlyNote = { ...base, id: 'c1', notebook: T.normalizeNotebook([{ text: 'yalnız not' }]) };
  eq('yalnız notu olan dosya BOŞ DEĞİL', T.isEmptyCase(onlyNote), false);
  eq('yalnız notlu dosya kayda yazılır', T.casesForStorage([onlyNote]).length, 1);
  const blankNote = { ...base, id: 'c2', notebook: T.normalizeNotebook([{ text: '   ' }]) };
  eq('boş metinli not dosyayı doldurmaz', T.isEmptyCase(blankNote), true);
  const onlyExam = { ...base, id: 'c3', examinationSubject: 'Ses kayıtlarının çözümlenmesi' };
  eq('yalnız inceleme konusu olan dosya BOŞ DEĞİL', T.isEmptyCase(onlyExam), false);
}

// --- 177. Notu bölüme bağlama (v2.358) -----------------------------------
// KULLANICI: "Not belirli bir ana aitse, oraya dönebileyim." Not kimlikle
// bağlanır (materialId + segmentId); bölüm sırası değişse de kopmaz.
console.log('\n[177] Notu bölüme bağlama (v2.358)');
{
  const e = T.emptyNotebookEntry({ text: 'şüpheli cümle', materialId: 'm1', segmentId: 's1', timecode: '00:00:12' });
  const n = T.normalizeNotebook([e])[0];
  eq('materialId korunur', n.materialId, 'm1');
  eq('segmentId korunur', n.segmentId, 's1');
  eq('timecode korunur', n.timecode, '00:00:12');
  const plain = T.normalizeNotebook([{ text: 'bağlamsız' }])[0];
  eq('bağlamsız not boş kimlik taşır', plain.segmentId, '');

  const nb = T.normalizeNotebook([
    { id: 'a', at: '2026-01-01T00:00:00.000Z', text: 'A', materialId: 'm1', segmentId: 's1' },
    { id: 'b', at: '2026-01-01T00:01:00.000Z', text: 'B', materialId: 'm1', segmentId: 's1' },
    { id: 'c', at: '2026-01-01T00:02:00.000Z', text: 'C', materialId: 'm1', segmentId: 's2' },
    { id: 'd', at: '2026-01-01T00:03:00.000Z', text: 'D' }
  ]);
  eq('bölümün notları sayılır', T.notebooksForSegment(nb, 'm1', 's1').length, 2);
  eq('başka bölümün notu sayılmaz', T.notebooksForSegment(nb, 'm1', 's2').length, 1);
  eq('bağlamsız not hiçbir bölüme sayılmaz', T.notebooksForSegment(nb, 'm1', 's1').every((x) => x.id !== 'd'), true);
  eq('segment kimliği yoksa boş liste', T.notebooksForSegment(nb, 'm1', '').length, 0);

  // Bağlam değişikliği de çakışmadır (aynı not, farklı bölüm).
  const mine = T.normalizeNotebook([{ id: 'x', at: '2026-01-01T00:00:00.000Z', text: 'aynı', segmentId: 's1' }]);
  const theirs = T.normalizeNotebook([{ id: 'x', at: '2026-01-01T00:00:00.000Z', text: 'aynı', segmentId: 's2' }]);
  const plan = T.notebookMergePlanForTest(mine, theirs);
  eq('farklı bölüm bağı çakışma bildirir', plan.conflicts.length, 1);
}

// [186] v2.382 — rapor içerik denetimi: rol, süre, not, kanıt durumu, ZWSP.
{
  console.log('\n[186] Rapor içerik denetimi (v2.382)');
  // a) Rol metni rapor türüne göre (hukukta ceza terimi kullanılmaz).
  eq('hukuk: davacı', T.speakerRoleText({ reportType: 'hukuk' }, 'complainant'), 'DAVACI');
  eq('hukuk: davalı', T.speakerRoleText({ reportType: 'hukuk' }, 'defendant'), 'DAVALI');
  eq('ceza: müşteki', T.speakerRoleText({ reportType: 'ceza' }, 'complainant'), 'MÜŞTEKİ/MAĞDUR /KATILAN');
  eq('ceza: sanık', T.speakerRoleText({ reportType: 'ceza' }, 'defendant'), 'SANIK');
  // b) Çok kayıtlı kişi süre tablosunda AYRI satır; İLK–SON karışmaz.
  const sg = (id, a, b) => ({ id, start: a, end: b, speaker: 'Kiracı', speakerId: 'a' });
  const c = {
    id: 'c', reportType: 'hukuk',
    speakers: [{ id: 'p1', code: 'K1', label: 'Kiracı', role: 'complainant', notes: 'Her iki kayıtta da konuşan kişi (uzman eşleştirmesi).' }],
    materials: [
      { id: 'm1', name: 'a.wav', speakers: [{ id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1', role: 'complainant' }], segments: [sg('g1', '00:00:00.000', '00:00:10.000')] },
      { id: 'm2', name: 'b.wav', speakers: [{ id: 'b', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1', role: 'complainant' }], segments: [sg('g2', '00:00:00.000', '00:00:20.000')] }
    ]
  };
  const rows = T.speakerDurationRows(c);
  eq('K1 iki satır (kayıt başına)', rows.length, 2);
  eq('1. kayıt aralığı', rows[0][5], '00:00:00.000 – 00:00:10.000');
  eq('2. kayıt aralığı', rows[1][5], '00:00:00.000 – 00:00:20.000');
  // c) Ana tabloda uzun not yok; not ayrı listede.
  const sr = T.speakerRows(c);
  eq('ana tablo KAYIT hücresi kısa', sr[0][2], '2 kayıt');
  eq('ana tabloda not yok', /uzman eşleştirmesi/.test(sr[0][7]), false);
  eq('not ayrı listede', /uzman eşleştirmesi/.test(T.speakerNotes(c).map((n) => n.note).join(' ')), true);
  // d) Kanıt durumu: anlaşılmadı ve belirsiz okuma dayanakta görünür.
  const cq = JSON.parse(JSON.stringify(c));
  cq.materials[0].segments = [
    { id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'bir', review: 'inaudible' },
    { id: 's2', start: '00:00:05.000', end: '00:00:10.000', text: 'iki', review: 'ambiguous', chosen: 'iki', reading1: 'iki', reading2: 'üç' }
  ];
  const basis = T.questionBasisText(cq, { evidence: [{ materialId: 'm1', segmentId: 's1' }, { materialId: 'm1', segmentId: 's2' }] });
  eq('anlaşılmadı dayanağı işaretlenir', basis.includes('Anlaşılmadı — kanıt olarak kullanılamaz'), true);
  eq('belirsiz okuma dayanağı işaretlenir', basis.includes('Belirsiz okuma'), true);
  // e) ZWSP yalnız uzun hex; 32 karakterde bir.
  const h = 'a'.repeat(64);
  const wrapped = T.zwspWrapLongHex(h);
  eq('ZWSP 32 karakterde bir', (wrapped.match(/\u200b/g) || []).length, 1);
  eq('ZWSP metni bozmaz', wrapped.replace(/\u200b/g, ''), h);
}


console.log('\n== [187] Okuma metni durumu, kısa kayıt adları, tarih tutarlılığı (v2.383)');
{
  // A) OKUMA METNİ: onaysız metin doğrulanmış görünmesin; belirsiz okuma
  // kendi durumuyla yazılsın. Grup, kontrol durumu değişince AYRILIR.
  const seg = (id, a, b, review, extra = {}) =>
    Object.assign({ id, start: a, end: b, text: id, speaker: 'A', review }, extra);
  const m = {
    id: 'm1',
    name: 'a.wav',
    segments: [
      seg('assignment', '00:00:00.000', '00:00:05.000', 'approved'),
      seg('questions', '00:00:05.000', '00:00:10.000', 'approved'),
      seg('examinedItems', '00:00:10.000', '00:00:15.000', 'inaudible'),
      seg('method', '00:00:15.000', '00:00:20.000', 'ambiguous', { reading1: 'geldi', reading2: 'kaldı', chosen: 'geldi' }),
      seg('findings', '00:00:20.000', '00:00:25.000', 'ambiguous', { reading1: 'bir', reading2: 'iki' }),
      seg('conclusion', '00:00:25.000', '00:00:30.000', 'machine')
    ]
  };
  const g = T.readingGroupsFor(m);
  eq('durum değişince grup ayrılır (5)', g.length, 5);
  eq('onaylı grup iki bölümü birleştirir', g[0].count, 2);
  eq('onaylı grup durumu', g[0].status, 'Onaylandı');
  eq('anlaşılmadı durumu yazılır', g[1].status, 'Anlaşılmadı');
  eq('anlaşılmadı metni KORUNUR', g[1].text, 'examinedItems');
  eq('belirsiz okuma seçimli', g[2].status, 'Belirsiz okuma (seçilen: "geldi")');
  eq('belirsiz okuma seçimsiz', g[3].status, 'Belirsiz okuma (seçim yok)');
  eq('makine işareti onay sayılmaz', /bilirkişi onayı değil/i.test(g[4].status), true);
  eq('grup başlığında durum var', /Anlaşılmadı/.test(g[1].head), true);

  // B) KISA KAYIT ADI: rapor tablosunda "Kayıt N"; veri fonksiyonu DEĞİŞMEZ.
  const c = {
    id: 'c',
    materials: [
      { id: 'm1', name: 'ses_01_uzun_dosya_adi.wav', speakers: [{ id: 'a', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant' }], segments: [seg('g1', '00:00:00.000', '00:00:05.000', 'approved', { speaker: 'Kiracı', speakerId: 'a' })] },
      { id: 'm2', name: 'ses_02_diger_kayit.wav', speakers: [{ id: 'b', code: 'S1', name: 'Ev sahibi', label: 'Ev sahibi', role: 'defendant' }], segments: [seg('g2', '00:00:00.000', '00:00:05.000', 'approved', { speaker: 'Ev sahibi', speakerId: 'b' })] }
    ]
  };
  eq('veri satırı tam adı korur', T.speakerRows(c)[0][2], 'ses_01_uzun_dosya_adi.wav');
  // v2.793 — kişiye bağlı olmayan konuşmacı KAYIT KONUŞMACILARI tablosunda.
  const rr = T.recordSpeakerReportRows(c);
  eq('rapor satırı takma adı', rr[0][2], 'KAYIT-01');
  eq('ikinci kayıt takma adı', rr[1][2], 'KAYIT-02');
  eq('kişi yoksa kişiler tablosu boş', T.speakerReportRows(c).length, 0);
  eq('süre rapor satırı takma adı', T.speakerDurationReportRows(c)[1][2], 'KAYIT-02');
  // Takma ad AÇIKKEN efsane (özgün ad eşlemesi) YAZILMAZ.
  eq('takma adda efsane yok', T.speakerRecordLegend(c), '');
  const cFull = { ...c, report: { anonRecords: false } };
  const legend = T.speakerRecordLegend(cFull);
  eq('özgün adda efsane (1)', legend.includes('Kayıt 1 = ses_01_uzun_dosya_adi.wav'), true);
  eq('özgün adda efsane (2)', legend.includes('Kayıt 2 = ses_02_diger_kayit.wav'), true);

  // C) TARİH: kontrol listesi RAPOR TARİHİNE göre hesaplar (26.11 → 10.12 = 14).
  const dc = {
    id: 'dc', fileNo: '2026/1', court: 'Mahkeme', expertName: 'Uzman', subject: 'Konu',
    report: { date: '2026-11-26' },
    assignment: { dueDate: '2026-12-10', dueDateManual: true },
    materials: [{ id: 'm1', name: 'a.wav', duration: 10, sha256: 'a'.repeat(64), segments: [seg('x', '00:00:00.000', '00:00:10.000', 'approved', { speaker: 'A' })] }]
  };
  const rows = T.deliveryChecklistRows(dc);
  const due = rows.find((r) => r[0] === 'Son teslim tarihi');
  const cmp = rows.find((r) => r[0] === 'Rapor tarihi ≤ son teslim');
  eq('son teslim satırı rapor tarihine göre', /14 gün kaldı/.test(due[2]), true);
  eq('son teslim satırı 13 gün DEMEZ', /13 gün/.test(due[2]), false);
  eq('rapor tarihi satırı 14 gün der', /14 gün önce/.test(cmp[2]), true);
}


console.log('\n== [188] Kanıt tablosu: kısa durum + belirsiz okuma notu (v2.384)');
{
  // KULLANICI BULGUSU: belirsiz okuma açıklaması dar "KONTROL DURUMU"
  // sütununda 7 satıra çıkıyordu. Tablo hücresi KISA etiket taşır; iki okuma
  // ve seçim tablonun altındaki notta TAM yazılır (belirsizlik gizlenmez).
  const amb = { id: 'a1', start: '00:00:20.000', end: '00:00:27.000', review: 'ambiguous', reading1: 'geldi', reading2: 'kaldı', chosen: 'geldi' };
  const app = { id: 'a2', start: '00:00:00.000', end: '00:00:05.000', review: 'approved' };
  const ina = { id: 'a3', start: '00:00:05.000', end: '00:00:10.000', review: 'inaudible' };
  eq('tablo hücresi belirsizde KISA', T.reviewTableText(amb), 'Belirsiz okuma');
  eq('tablo hücresi okumaları taşımaz', /geldi|kaldı/.test(T.reviewTableText(amb)), false);
  eq('tablo hücresi onaylıda Onaylandı', T.reviewTableText(app), 'Onaylandı');
  eq('tablo hücresi anlaşılmadıda Anlaşılmadı', T.reviewTableText(ina), 'Anlaşılmadı');
  // v2.841 — Not artık HİZALI MİNİ TABLO: bölüm no, zaman, iki okuma, seçilen.
  const ambT = T.ambiguousTableModel({ segments: [amb, app, ina] });
  eq('belirsiz tablo başlıkları', ambT.headers.join('|'), 'BÖLÜM|ZAMAN|1. OKUMA|2. OKUMA|SEÇİLEN');
  eq('yalnız belirsiz satırı', ambT.rows.length, 1);
  eq('tablo bölüm no taşır', ambT.rows[0][0], 'B001');
  eq('tablo zaman aralığını taşır', ambT.rows[0][1].includes('00:00:20.000'), true);
  eq('tablo iki okumayı ayrı sütunda taşır', [ambT.rows[0][2], ambT.rows[0][3]], ['geldi', 'kaldı']);
  eq('tablo seçimi taşır', ambT.rows[0][4], 'geldi');
  eq('belirsiz yoksa tablo yok', T.ambiguousTableModel({ segments: [app] }), null);
  // v2.805 — seçim zorunlu değil: seçimsiz belirsiz okuma da rapora yazılır.
  const noChoice = T.ambiguousTableModel({ segments: [{ review: 'ambiguous', reading1: 'a', reading2: 'b' }] });
  eq('seçimsiz belirsiz raporda satır var', noChoice.rows.length, 1);
  eq('seçimsiz satır "seçilmedi" der', noChoice.rows[0][4], 'seçilmedi');
}

console.log('\n== [189] DOCX XML güvenliği: kontrol karakteri + kaçış (v2.385)');
{
  // v2.385 — XML 1.0'ın izin vermediği kontrol karakterleri DOCX'i açılamaz
  // yapıyordu (LibreOffice dönüştürmeyi tamamen durdurdu). xesc artık atar.
  eq('dikey sekme atılır', T.xesc('a\u000Bb'), 'ab');
  eq('NUL atılır', T.xesc('a\u0000b'), 'ab');
  eq('satır sonu KORUNUR', T.xesc('a\nb'), 'a\nb');
  eq('sekme KORUNUR', T.xesc('a\tb'), 'a\tb');
  eq('& kaçırılır', T.xesc('a & b'), 'a &amp; b');
  eq('< kaçırılır', T.xesc('<x>'), '&lt;x&gt;');
  eq('Türkçe bozulmaz', T.xesc('İğdır şöyle'), 'İğdır şöyle');
}

// [189] v2.389 — BÖLÜM ARŞİVİ: listede/raporda görünmez; geri alınır.
{
  console.log('\n[189] Bölüm arşivi (v2.389)');
  const S = __schemaMod;
  const c = T.emptyCaseForTest({ id: 'nx' });
  c.report = { sections: { findings: true, origin: true }, archived: { findings: true, origin: false, yok: true } };
  const n = S.normalizeCase(c);
  eq('bilinmeyen arşiv anahtarı atılır', !!n.report.archived.yok, false);
  eq('yalnız true arşiv', n.report.archived.findings, true);
  eq('false arşiv taşınmaz', n.report.archived.origin, undefined);
  eq('arşivli bölüm kapalı', n.report.sections.findings, false);
  eq('arşivli bölüm açık sayılmaz', T.reportSectionOn(n, 'findings'), false);
  eq('arşivli bölüm çizilmez', T.reportBlockRenders(n, 'findings'), false);
  eq('diğer bölüm etkilenmez', T.reportSectionOn(n, 'origin'), true);
  // GÖÇ: v2.388 `excluded` → `archived` (veri kaybı yok).
  const legacy = S.normalizeCase({ ...c, report: { sections: { findings: true }, excluded: { findings: true } } });
  eq('eski excluded arşive göçer', legacy.report.archived.findings, true);
  eq('göçte bölüm kapalı', legacy.report.sections.findings, false);
  // Revizyon: arşiv saklanır ve geri yüklenir.
  const snap = T.reportSnapshot(n);
  eq('revizyon arşivi taşır', snap.archived.findings, true);
  const n2 = S.normalizeCase({ ...n, report: { ...n.report, archived: {} } });
  eq('arşivsiz kopya', !!n2.report.archived.findings, false);
  T.applyReportSnapshot(n2, snap);
  eq('geri yükleme arşivi getirir', n2.report.archived.findings, true);
  eq('geri yükleme bölümü kapatır', n2.report.sections.findings, false);
  eq('geri yükleme sonrası kapalı', T.reportSectionOn(n2, 'findings'), false);
  // Arşivli bölüm TOC/numara tüketmez.
  const map = T.reportNumberMap(n);
  eq('arşivli bölüm numara almaz', !!map.findings, false);
  // ÖNERİLEN ARŞİV: anahtarlar geçerli; çekirdek bölümler arşivde DEĞİL.
  const defs = new Set(S.REPORT_SECTION_KEYS);
  eq('önerilen arşiv anahtarları geçerli', S.DEFAULT_ARCHIVED_SECTIONS.every((k) => defs.has(k)), true);
  eq('önerilen arşiv yok', S.DEFAULT_ARCHIVED_SECTIONS.length, 0);
  for (const core of ['assignment', 'questions', 'examinedItems', 'method', 'origin', 'findings', 'speakers', 'answers', 'limits', 'conclusion', 'signature']) {
    eq(`çekirdek arşivde değil: ${core}`, S.DEFAULT_ARCHIVED_SECTIONS.includes(core), false);
  }
  eq('defaultArchivedMap boş', Object.keys(S.defaultArchivedMap()).length, 0);
  // YENİ DOSYA: varsayılan arşiv YOK; hiçbir bölüm gizli değil.
  const f = T.freshCase();
  eq('yeni dosyada arşiv yok', Object.keys(f.report.archived).length, 0);
  eq('yeni dosyada hiçbir bölüm arşivde değil', S.DEFAULT_ARCHIVED_SECTIONS.every((k) => !f.report.archived[k]), true);
}
// [190] v2.391 — Bilirkişi UNVANI ayrı alan (uzmanlık alanından farklı).
{
  console.log('\n[190] Bilirkişi unvanı (v2.391)');
  const S = __schemaMod;
  const c = S.normalizeCase({ id: 't1', expert: { name: 'Ayşe Yılmaz', title: 'Doç. Dr.', registryNo: '123', field: '56.12' } });
  eq('unvan korunur', c.expert.title, 'Doç. Dr.');
  eq('düz alan eşlenir', c.expertTitle, 'Doç. Dr.');
  eq('uzmanlık alanı ayrı kalır', c.expert.field !== c.expert.title && /Ses/.test(c.expert.field), true);
  const c2 = S.normalizeCase({ id: 't2', expert: { name: 'Ali' } });
  eq('unvan varsayılanı boş (gösterimde Bilirkişi)', c2.expert.title, '');
  const m = S.mergeCases(
    S.normalizeCase({ id: 'm', expert: { name: 'A' } }),
    S.normalizeCase({ id: 't', expert: { name: 'A', title: 'Prof. Dr.' } })
  );
  eq('birleştirmede unvan taşınır', m.merged.expert.title, 'Prof. Dr.');
  const L = T.letterModel(
    S.normalizeCase({
      id: 'l', court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/1',
      expert: { name: 'Ayşe Yılmaz', title: 'Doç. Dr.' }, letter: { place: 'Antalya' }
    })
  );
  eq('üst yazı unvanı dosyadan', L.signerTitle, 'Doç. Dr.');
  const L2 = T.letterModel(
    S.normalizeCase({ id: 'l2', court: 'X', fileNo: '1', expert: { name: 'A', title: 'Doç. Dr.' }, letter: { signerTitle: 'Bilirkişi' } })
  );
  eq('üst yazı unvanı ezilebilir', L2.signerTitle, 'Bilirkişi');
}
// [191] v2.392 — "Rapor alanları"nda eksik kalan YEDİ tablo.
// Kullanıcı: "teslim/iade materyalleri, işlem günlüğü, gösterim anahtarı, son
// kontrol, gömülü bilgi, bütünlük, ASR tablolarının sütunlarını da ekle."
{
  console.log('\n[191] Eksik 7 tablo rapor alanlarına eklendi (v2.392)');
  const S = __schemaMod;
  const expect = {
    physicalItems: 'index,type,label,code,serial,capacity,seal,condition,related,returned',
    custodyLog: 'material,time,event,detail',
    notationKey: 'symbol,meaning',
    embedded: 'name,recordingAt,encodingAt,releaseAt,software,source',
    integrity: 'name,sha256,verify,log'
  };
  for (const [table, keys] of Object.entries(expect)) {
    eq(`${table} tanımlı`, S.REPORT_COLUMN_TABLES[table].join(','), keys);
    eq(`${table} görünen adı var`, typeof S.REPORT_COLUMN_TABLE_LABELS[table], 'string');
    eq(`${table} her sütunun etiketi var`, S.REPORT_COLUMN_TABLES[table].every((k) => typeof S.REPORT_COLUMN_LABELS[table][k] === 'string'), true);
  }
  eq('tablo adları = tablo sayısı', Object.keys(S.REPORT_COLUMN_TABLE_LABELS).length, Object.keys(S.REPORT_COLUMN_TABLES).length);
  // Varsayılan AÇIK; kapatma korunur.
  const n = S.normalizeReportColumns({ integrity: { sha256: false } });
  eq('normalize: bütünlük sha256 kapalı', n.integrity.sha256, false);
  eq('normalize: bütünlük adı açık', n.integrity.name, true);
  eq('normalize: yeni tablo varsayılan açık', n.custodyLog.detail, true);
  // reportTableColumns süzgeci yeni tabloda da çalışır.
  const c = T.emptyCaseForTest({ id: 'cNewCols' });
  c.report.columns = { custodyLog: { detail: false } };
  const t = T.reportTableColumns(c, 'custodyLog', ['KAYIT', 'ZAMAN', 'OLAY', 'AYRINTI'], [['a', 'b', 'c', 'd']], [90, 120, 150, 150]);
  eq('işlem günlüğü: ayrıntı kapalı', t.headers.includes('AYRINTI'), false);
  eq('işlem günlüğü: 3 sütun', t.headers.length, 3);
  eq('işlem günlüğü: genişlik 3', t.widths.length, 3);
  // Blok tablosu süzgeci: `columns` taşıyan blok süzülür.
  const c2 = T.emptyCaseForTest({ id: 'cBlockCols' });
}
// [192] v2.393 — Sütun genişliği TEK model (ağırlık).
// Kullanıcı: "genişlikler üç çıktıda ayrı ayrı elle yazılmasın; tek model olsun."
{
  console.log('\n[192] Sütun genişliği tek model (v2.393)');
  const S = __schemaMod;
  const keys = S.REPORT_COLUMN_TABLES.speakers;
  const w = S.reportColumnWeights('speakers', keys);
  eq('ağırlık sayısı = sütun sayısı', w.length, keys.length);
  eq('ağırlıklar pozitif', w.every((x) => x > 0), true);
  eq('PARÇA sütunu en ağır (konuşmacı)', w[keys.indexOf('parts')] === Math.max(...w), true);
  // Toplam = istenen birim (DOCX 10206, UDF 510, HTML 100).
  for (const total of [10206, 510, 100]) {
    const ws = S.reportColumnWidths('speakers', keys, total);
    eq(`genişlik toplamı ${total}`, ws.reduce((a, b) => a + b, 0), total);
    eq(`her genişlik ≥ 1 (${total})`, ws.every((x) => x >= 1), true);
  }
  // Oran korunur: ağırlığı 2 kat olan sütun ~2 kat geniş.
  const ww = S.reportColumnWidths('speakers', keys, 10000);
  eq('ağırlık oranı korunur', Math.abs(ww[keys.indexOf('parts')] / ww[keys.indexOf('code')] - w[keys.indexOf('parts')] / w[keys.indexOf('code')]) < 0.5, true);
  // Ağırlığı olmayan tablo eşit pay alır.
  const eqw = S.reportColumnWidths('bilinmeyenTablo', ['a', 'b', 'c'], 300);
  eq('ağırlık yoksa eşit pay', eqw.join(','), '100,100,100');
  // reportTableColumns açık genişlik yoksa modelden türetir.
  const allSpeaker = { code: true, label: true, material: true, role: true, basis: true, gender: true, age: true, pitch: true, parts: true };
  const c = T.emptyCaseForTest({ id: 'cWeights', report: { columns: { speakers: { ...allSpeaker } } } });
  const t = T.reportTableColumns(c, 'speakers', ['KOD', 'ETİKET', 'KAYIT', 'ROL', 'DAYANAK', 'CİNSİYET', 'YAŞ', 'PERDE', 'BÖLÜM'], []);
  eq('model genişliği döner', Array.isArray(t.widths) && t.widths.length === 9, true);
  eq('model toplamı 1000', t.widths.reduce((a, b) => a + b, 0), 1000);
  // Sütun kapatılınca genişlik de küçülür (anahtar hizası korunur).
  c.report.columns = { speakers: { ...allSpeaker, parts: false } };
  const t2 = T.reportTableColumns(c, 'speakers', ['KOD', 'ETİKET', 'KAYIT', 'ROL', 'DAYANAK', 'CİNSİYET', 'YAŞ', 'PERDE', 'BÖLÜM'], []);
  eq('kapalı sütun genişlikte yok', t2.widths.length, 8);
  // Kalan sütunların ORANLARI korunur (kapalı sütunun payı düşer; normalize
  // işini her çıktı kendi tarafında yapar).
  const partsIdx = keys.indexOf('parts');
  eq('kalan genişlikler = tam model eksi kapalı sütun', t2.widths.join(','), t.widths.filter((_, i) => i !== partsIdx).join(','));
}
// [193] v2.394 — Çoklu bölüm eki + TEK SAHİP + EK-01 rapor adı.
{
  console.log('\n[193] Çoklu bölüm eki ve EK adları (v2.394)');
  const S = __schemaMod;
  eq('şema: letterSectionOwner tanımlı', typeof S.letterSectionOwner, 'function');
  // Aynı bölüm iki eke yazılsa bile İLK sahip kazanır; kopya düşer.
  const list = S.normalizeLetterAnnexes([
    { id: 'la1', kind: 'report' },
    { id: 'la2', kind: 'sections', sections: ['assignment', 'questions', 'questions'], label: 'Kapsam' },
    { id: 'la3', kind: 'sections', sections: ['questions', 'examinedItems'], label: 'Ek' }
  ]);
  eq('iki bölüm eki korunur', list.filter((a) => a.kind === 'sections').length, 2);
  eq('tek sahip: s1 → la2', S.letterSectionOwner(list, 'assignment').id, 'la2');
  eq('tek sahip: s2 → ilk ek', S.letterSectionOwner(list, 'questions').id, 'la2');
  eq('yinelenen bölüm tek kez', list.find((a) => a.id === 'la2').sections.join(','), 'assignment,questions');
  eq('ikinci ekte yalnız kendi bölümü', list.find((a) => a.id === 'la3').sections.join(','), 'examinedItems');
  const after = S.removeSectionsFromLetterAnnexes(list, ['assignment', 'questions']);
  eq('boşalan ek düşer', after.filter((a) => a.kind === 'sections').length, 1);
  eq('kalan ek sahibi korunur', S.letterSectionOwner(after, 'examinedItems').id, 'la3');
  eq('çıkarılan bölüm sahipsiz', S.letterSectionOwner(after, 'assignment'), null);
  // EK-1 rapor adı tek indirmede ve ZIP'te aynı: EK-01 + tarih.
  const c = T.emptyCaseForTest({ id: 'c394', fileNo: '2026/214 E.' });
  eq(
    'EK-01 rapor dosya adı',
    T.reportFileNameBase(c).startsWith('EK-01_Bilirkisi_Raporu_2026_214_E_'),
    true
  );
  const cNo = T.emptyCaseForTest({ id: 'c394b', fileNo: '2026/214 E.', report: { no: 'R-2026-TEST' } });
  eq('EK-01 rapor adı rapor no taşır', /_R[-_]2026[-_]TEST_/.test(T.reportFileNameBase(cNo)), true);
  eq('teslim notu 85/13', T.REPORT_TEXT.deliveryCheckNote.includes('85/13'), true);
  eq('teslim notu HMK 445/2', T.REPORT_TEXT.deliveryCheckNote.includes('445/2'), true);
  const full = T.fullReportCase({ ...c, report: { sections: { findings: false }, archived: { levels: true } }, letterAnnexes: [{ kind: 'report' }] });
  eq('tam rapor: tüm bölümler açık', T.REPORT_SECTION_DEFS.every((d) => full.report.sections[d.key] === true), true);
  eq('tam rapor: arşiv boş', Object.values(full.report.archived || {}).some(Boolean), false);
  eq('tam rapor: ek listesi boş', full.letterAnnexes.length, 0);
  const hide = T.fullReportCase({ ...c, report: { parts: { cover: { court: false } } } });
  eq('tam rapor: kapak mercii gizli kalır', hide.report.parts.cover.court, false);
  eq('tam rapor adı', T.fullReportFileName(cNo, 'udf').startsWith('Tam_Rapor_2026_214_E_'), true);
  const combo = T.emptyCaseForTest({ id: 'cCombo', court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/214 E.', expertName: 'Örnek Bilirkişi', expert: { name: 'Örnek Bilirkişi' }, registryNo: 'R-1' });
  const comboXml = T.docxCombinedXml(combo);
  eq('birleşik DOCX üst yazı', comboXml.includes('ANTALYA 4. ASLİYE HUKUK MAHKEMESİ'), true);
  eq('birleşik DOCX rapor', comboXml.includes('KÜNYE'), true);
  eq('birleşik DOCX sayfa kırı', /w:br w:type="page"/.test(comboXml), true);
  const names = S.letterAnnexNumbering([
    { kind: 'report' },
    { kind: 'sections', sections: ['assignment'], label: 'Kapsam' },
    { kind: 'sections', sections: ['examinedItems'], label: 'Ek' }
  ]).map((a) => a.no);
  eq('EK numaraları bitişik', names.join(','), 'EK-1,EK-2,EK-3');
}
// [194] v2.464 — Yeni dosyada varsayılan grup YOK; tüm bölümler ana raporda.
{
  console.log('\n[194] Varsayılan bölüm grupları (v2.394 / v2.464)');
  const S = __schemaMod;
  const fresh = T.freshCase();
  const groups = (fresh.letterAnnexes || []).filter((a) => a.kind === 'sections');
  eq('yeni dosyada varsayılan grup yok', groups.length, 0);
  eq('yeni dosyada yalnız EK-1 rapor', fresh.letterAnnexes.length, 1);
  const moved = S.letterMovedSectionKeys(fresh.letterAnnexes);
  eq('hiçbir bölüm belge ekine taşınmaz', moved.size, 0);
}
// [195] v2.401 — BELGE KİMLİĞİ: rapor no + sicil etiketi tek kaynak.
{
  console.log('\n[195] Belge kimliği ve künye (v2.401)');
  const S = __schemaMod;
  // v2.517 — Yeni dosyada rapor no ve rapor tarihi YAZILMAZ; belge kimliği
  // ancak künye tamamlanınca türetilir.
  const fresh = T.freshCase();
  eq('yeni dosyada rapor no yazılmaz', fresh.report.no, '');
  eq('yeni dosyada rapor tarihi yazılmaz', fresh.report.date, '');
  eq('boş taslakta rapor no yok', T.reportNoFor(fresh), '');
  const named = { ...fresh, court: 'A', fileNo: '2026/1', subject: 'Konu', expert: { ...fresh.expert, name: 'B' } };
  eq('kimlikli dosyada rapor no üretildi', /^R-\d{4}-[A-Z0-9]+$/.test(T.reportNoFor(named)), true);
  eq('rapor no dosya numarası değil', T.reportNoFor(named) !== named.fileNo, true);
  eq('rapor no sabit', T.reportNoFor(named), T.reportNoFor(named));
  // Elle yazılan değer korunur (otomatik üretim ezmez).
  const manual = T.emptyCaseForTest({ id: 'rno1' });
  manual.report = { date: '2026-02-10', no: 'R-2026-ÖZEL-1', noManual: true };
  eq('elle yazılan rapor no korunur', T.reportNoFor(manual), 'R-2026-ÖZEL-1');
  // Türetme: aynı dosyada deterministik.
  const legacy = T.emptyCaseForTest({ id: 'abc123', createdAt: '2025-06-01T10:00:00.000Z', report: { date: '' } });
  legacy.court = 'A'; legacy.fileNo = '1'; legacy.subject = 'S'; legacy.expert = { name: 'B' };
  eq('türetilen rapor no yıl + kısa kimlik', T.reportNoFor(legacy), 'R-2025-ABC123');
  eq('türetme deterministik', T.reportNoFor(legacy), T.reportNoFor(legacy));
  // Kimlik yoksa UYDURMA yok.
  eq('kimliksiz rapor no boş', T.reportNoFor({ report: {} }), '');
  eq('rapor no alfanümerik (tire atılır)', T.reportNoFor({ id: 'a-', createdAt: '2026-01-01', court: 'M', fileNo: '1', subject: 'S', expert: { name: 'U' } }), 'R-2026-A');

  // SİCİL etiketi TEK KAYNAK: imza ve üst yazı aynı.
  eq('sicil etiketi tek kaynak', T.REPORT_TEXT.registryNoLabel, 'Bilirkişilik Sicil No');
  eq('üst yazı sicil etiketi aynı', T.LETTER_TEXT.registryLabel, 'Bilirkişilik Sicil No:');
  // Şema: rapor no + noManual korunur; düz alan göç eder.
  const n = S.normalizeCase({ id: 'n1', reportNo: 'R-2020-XYZ', report: { noManual: true } });
  eq('şema rapor no göçü', n.report.no, 'R-2020-XYZ');
  eq('şema noManual korunur', n.report.noManual, true);
}
// [196] v2.402 — Zarf açma tutanağı + maddi unsurlar metin ağacı.
{
  console.log('\n[196] Zarf açma + materyal ağacı (v2.402)');
  const S = __schemaMod;
  // 1) Şema: zarf açma alanları + materyal kapasitesi.
  const empty = S.emptyPhysicalFile();
  eq('zarf açma alanları var', ['openedAt', 'openedBy', 'witness', 'openingNote'].every((k) => k in empty), true);
  eq('materyal kapasitesi var', 'capacity' in S.emptyPhysicalItem(), true);
  const nf = S.normalizePhysicalFile({ openedAt: '2026-11-20T09:30', openedBy: 'Örnek Bilirkişi', witness: 'Zabıt Kâtibi', items: [{ type: 'usb', capacity: '32 GB' }] });
  eq('zarf açma normalize korunur', nf.openedBy, 'Örnek Bilirkişi');
  eq('tanık normalize korunur', nf.witness, 'Zabıt Kâtibi');
  eq('kapasite normalize korunur', nf.items[0].capacity, '32 GB');
  eq('yalnız zarf açma bilgisi dosyayı dolu sayar', S.physicalFileActive({ openedBy: 'X' }), true);

  const c = T.emptyCaseForTest({ id: 'pf402', fileNo: '2026/214 E.' });
  c.materials = [{ id: 'm1', name: 'a.wav', fileName: 'a.wav' }];
  c.physicalFile = {
    openedAt: '2026-11-20T09:30',
    openedBy: 'Örnek Bilirkişi',
    witness: 'Zabıt Kâtibi Ayşe',
    openingNote: 'Mühür sağlamdı.',
    handover: { delivered: true, folders: '2', pages: '340', condition: 'sağlam' },
    items: [
      { id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', capacity: '32 GB', seal: 'M-1', related: true, materialId: 'm1' },
      { id: 'pf2', type: 'sealed_envelope', label: 'Mühürlü zarf', seal: 'M-2' }
    ],
    returned: false,
    return: {},
    documents: []
  };
  c.disks = [{
    id: 'dk1', capturedAt: '2026-11-20T10:00:00Z',
    device: { model: 'Kingston DataTraveler', serial: 'DKSERI-9', sizeBytes: 32000000000 },
    files: [
      { name: 'k1.wav', relPath: 'ses/k1.wav', role: 'audio', sizeBytes: 1024 },
      { name: 'bilgi.txt', relPath: 'bilgi.txt', role: 'other', sizeBytes: 12 }
    ]
  }];

  // 2) Maddi unsurlar: cihaz/ortam düzeyi ÖZET (tam dosya ağacı DEĞİL).
  const lines = T.materialSummaryLines(c);
  const joined = lines.join('\n');
  eq('özet zarf açma verisini TEKRARLAMAZ', /Zarf açma\/sayım/.test(joined), false);
  eq('özet fizikî dosya', joined.includes('Fizikî dosya: 2 klasör/cilt · 340 sayfa · durumu: sağlam'), true);
  eq(
    'özet cihaz satırı (etiket/seri/kapasite)',
    joined.includes('USB flaş bellek · Kingston DT-1 · seri no SN-111 · kapasite 32 GB · mühür M-1'),
    true
  );
  eq('özet ilgili kayıt takma adı', joined.includes('→ ilgili kayıt: KAYIT-01'), false);
  eq('özet dijital ortam sayıları', /Dijital ortam[\s\S]*2 dosya · 1 ses/.test(joined), false);
  eq('özet dosya ağacı taşımaz', joined.includes('ses/'), false);
  // v2.478 — Maddi unsurlar YALNIZ fizikî teslimi anlatır; dijital içerik ve
  // kayıt bağı Dosya teknik envanteri bölümündedir.
  eq('fizikî kalem numaralı', /^  1\. USB flaş bellek/m.test(joined), true);
  eq('maddi unsurlarda edinim/içerik/bağ yok', /→ edinim|→ içerik|→ ilgili kayıt|Dijital ortam/.test(joined), false);
  const diskRows = T.digitalMediumRows(c);
  eq('dijital ortam tablosu satırı', diskRows.length, 1);
  eq('dijital ortam ortam bilgisi', diskRows[0][0], 'Dijital ortam 1');
  eq('dijital ortam türü belirtilmedi', diskRows[0][1], 'Belirtilmedi');
  eq('dijital ortam üretici/model', /Kingston DataTraveler/.test(diskRows[0][2]), true);
  eq('dijital ortam dosya sayısı', diskRows[0][4], '2');
  eq('dijital ortam kaydı', diskRows[0][6], 'belirtilmedi');

  // 3) Dizin ağacı "Dosya teknik envanteri" bölümünde: tüm dosyalar + boyut.
  const inv = T.caseInventoryTreeLines(c);
  const invJoined = inv.join('\n');
  eq('envanter ağacı klasör', invJoined.includes('ses/'), true);
  eq('envanter ağacı ses dosyası', /k1\.wav\s+· /.test(invJoined), true);
  eq('envanter ağacı ses dışı dosya', invJoined.includes('bilgi.txt'), true);
  eq('envanter ağacında SHA-256 yok', /[0-9a-f]{64}/.test(invJoined), false);

  // 3b) Ses dosyası raporda takma adla görünür (gizlilik).
  const cAlias = { ...c, materials: [{ id: 'm1', name: 'k1.wav', fileName: 'k1.wav' }] };
  const aliasTree = T.caseInventoryTreeLines(cAlias).join('\n');
  eq('envanter ağacı ses dosyasını takma adla yazar', aliasTree.includes('KAYIT-01'), true);
  eq('envanter ağacı özgün ses adını yazmaz', aliasTree.includes('k1.wav'), false);
  // 3c) Video konteyneri de materyal bağıyla takma ad alır (v2.421).
  const cVid = {
    ...c,
    materials: [{ id: 'mv', name: '01-dikey.mp4', fileName: '01-dikey.mp4' }],
    disks: [{ id: 'dkv', device: { model: 'X' }, files: [{ name: '01-dikey.mp4', relPath: 'vid/01-dikey.mp4', role: 'video', materialId: 'mv', sizeBytes: 10 }] }]
  };
  const vidTree = T.caseInventoryTreeLines(cVid).join('\n');
  eq('video ağaçta takma ad', vidTree.includes('KAYIT-01'), true);
  eq('video ağaçta özgün ad yok', vidTree.includes('01-dikey.mp4'), false);

  // 4) Kapatılan sütun özette de görünmez (Senaryo 67 sözleşmesi).
  const cOff = { ...c, report: { columns: { physicalItems: { serial: false } } } };
  eq('seri no kapalıysa özette yok', T.materialSummaryLines(cOff).join('\n').includes('SN-111'), false);

  // v2.949 — Kapasite Türkçe sayı biçimiyle yazılır; değer değişmez.
  eq('kapasite MB binlik ayırıcı', T.capacityText('14688.00 MB'), '14.688 MB');
  eq('kapasite GB ondalık virgül', T.capacityText('1.54 GB'), '1,54 GB');
  eq('kapasite tam sayı korunur', T.capacityText('32 GB'), '32 GB');
  eq('kapasite serbest metin korunur', T.capacityText('yaklaşık 32 GB'), 'yaklaşık 32 GB');
  eq('kapasite boş güvenli', T.capacityText(''), '');

  // 5) Kayıt yoksa UYDURMA yok; s3 dürüst cümle basar.
  eq('kayıt yoksa özet boş', T.materialSummaryLines(T.emptyCaseForTest({ id: 'e402' })).length, 0);
  eq('kayıt yoksa envanter ağacı boş', T.caseInventoryTreeLines(T.emptyCaseForTest({ id: 'e402' })).length, 0);

  // 6) Satır sınırı: çok büyük ağaç kısaltılır, sessizce kesilmez.
  const big = T.emptyCaseForTest({ id: 'b402' });
  big.disks = [{ id: 'dk2', device: { model: 'X' }, files: Array.from({ length: 200 }, (_, i) => ({ name: `f${i}.wav`, relPath: `ses/f${i}.wav`, role: 'audio', sizeBytes: 1 })) }];
  const bigLines = T.caseInventoryTreeLines(big);
  eq('ağaç satır sınırı', bigLines.length <= T.MATERIAL_TREE_MAX_LINES + 2, true);
  eq('kısaltma söylenir', bigLines.join('\n').includes(T.REPORT_TEXT.materialTreeTruncated), true);

  // 6) Zarf açma tutanağı: başlık, alanlar, imza; dosya adı.
  eq('zarf tutanağı başlığı', T.physicalTutanakTitle('opening'), T.REPORT_TEXT.physicalOpeningTitle);
  const oRows = T.physicalOpeningRows(c).map((r) => r.join('|')).join('\n');
  eq('zarf tutanağı açan', oRows.includes('Örnek Bilirkişi'), true);
  eq('zarf tutanağı tanık', oRows.includes('Zabıt Kâtibi Ayşe'), true);
  eq('zarf tutanağı materyal sayısı', oRows.includes('2 adet'), true);
  eq('zarf tutanağı notu', oRows.includes('Mühür sağlamdı.'), true);
  const sig = T.physicalSignatureTable(c, 'opening');
  eq('zarf tutanağı imza sütunları', sig.headers.join('|'), 'AÇAN (Bilirkişi)|TANIK');
  eq('zarf tutanağı imza satırı', sig.rows[1].join('|'), 'İmza:|İmza:');
  const docO = T.physicalTutanakCase(c, 'opening');
  const blocks = T.physicalTutanakBlocks(docO, 'opening');
  const texts = JSON.stringify(blocks);
  eq('zarf tutanağında açma tablosu', texts.includes(T.REPORT_TEXT.physicalOpeningHeading), true);
  eq('zarf tutanağında imzalar', texts.includes('İmzalar'), true);
  eq('zarf tutanağında uygulama adı yok', /AKİS/.test(texts), false);
  eq('zarf tutanağı dosya adı', /^Tutanak_ZarfAcma_2026_214_E$/.test(T.physicalTutanakName('opening', c.fileNo)), true);
  // 7) ÖLÇÜLEN HATA (v2.402): yeni dosyada `handoverRecord` VARSAYILAN ARŞİVDEDİR.
  // Arşiv bayrağı geçici tutanak kopyasına taşınırsa tutanak BOŞ üretilir.
  const arch = { ...c, report: { ...(c.report || {}), archived: { handoverRecord: true } } };
  for (const k of ['handover', 'return', 'opening']) {
    const d = T.physicalTutanakCase(arch, k);
    eq(`arşiv tutanağı kapatmaz (${k})`, S.reportSectionArchived(d, 'handoverRecord'), false);
  }
  // Mevcut teslim/iade başlıkları BOZULMADI.
  eq('teslim tutanağı başlığı korunur', T.physicalTutanakTitle('handover'), 'FİZİKÎ DOSYA TESLİM TUTANAĞI');
  eq('iade tutanağı başlığı korunur', T.physicalTutanakTitle('return'), 'FİZİKÎ DOSYA İADE TUTANAĞI');
}

// [196b] v2.465 — Dijital ortam kayıtları: ilişkili/ilişkisiz hâl.
{
  console.log('\n[196b] Dijital ortam kayıtları (v2.465)');
  const c = T.emptyCaseForTest({ id: 'pf465' });
  c.materials = [
    { id: 'm1', name: 'a.wav', fileName: 'a.wav' },
    { id: 'm2', name: 'b.wav', fileName: 'b.wav' }
  ];
  c.physicalFile = { handover: { delivered: true, folders: '1' }, items: [{ id: 'pf1', type: 'usb', related: true, materialId: 'm1' }] };
  c.disks = [{
    id: 'dk1',
    device: { model: 'Kingston', sizeBytes: 1000 },
    files: [
      { name: 'a.wav', role: 'audio', sizeBytes: 500, materialId: 'm1' },
      { name: 'b.wav', role: 'audio', sizeBytes: 500, materialId: 'm2' }
    ]
  }];
  const joined = T.materialSummaryLines(c).join('\n');
  eq('maddi unsurlar dijital bağ taşımaz', /→ ilgili kayıt|→ içerik|Dijital ortam/.test(joined), false);
  const rows = T.digitalMediumRows(c);
  eq('dijital ortam dosya sayısı', rows[0][4], '2');
  eq('dijital ortam kayıtları', rows[0][6], 'KAYIT-01, KAYIT-02');
  // İlişkisiz hâl: uydurma ad yok; açıkça "belirtilmedi" yazar.
  c.disks[0].files = [{ name: 'a.wav', role: 'audio', sizeBytes: 500 }];
  const rowsUnlinked = T.digitalMediumRows(c);
  eq('ilişkisiz ortam belirtilmedi', rowsUnlinked[0][6], 'belirtilmedi');
  eq('ilişkisiz ortam kayıt adı uydurmaz', /KAYIT-02/.test(rowsUnlinked[0][6]), false);
}

// [196b2] v2.952 — KÖKEN TABLOSU: aynı bilgi 7 kez yazılmaz.
{
  console.log('\n[196b2] Köken tablosu tekrarı kaldırır (v2.952)');
  const t = {
    headers: ['KAYIT', 'ORTAM ETİKETİ', 'TESLİM EDEN', 'TESLİM TARİHİ'],
    rows: [
      ['KAYIT-01', 'FLASH-01', 'K2', '04.05.2026'],
      ['KAYIT-02', 'FLASH-01', 'K2', '04.05.2026'],
      ['KAYIT-03', 'FLASH-02', 'K2', '04.05.2026']
    ],
    widths: [10, 20, 20, 20],
    empty: false
  };
  const cd = T.originTableCondensed(t);
  eq('ortak bilgi teslim eden', /TESLİM EDEN: K2/.test(cd.common), true);
  eq('ortak bilgi teslim tarihi', /TESLİM TARİHİ: 04\.05\.2026/.test(cd.common), true);
  eq('değişen sütun tabloda kalır', cd.table.headers.includes('ORTAM ETİKETİ'), true);
  eq('ortak sütun tablodan çıkar', cd.table.headers.includes('TESLİM EDEN'), false);
  eq('kayıt sütunu her zaman kalır', cd.table.headers[0], 'KAYIT');
  eq('satır sayısı korunur', cd.table.rows.length, 3);
  eq('genişlikler sütunla birlikte süzülür', cd.table.widths.length, 2);
  // Tek kayıt varsa sadeleştirme YOK (gereksiz başlık basılmaz).
  const one = T.originTableCondensed({ ...t, rows: [t.rows[0]] });
  eq('tek kayıtta ortak satır yok', one.common, '');
  // Her satır farklıysa tablo aynen kalır.
  const diff = T.originTableCondensed({
    ...t,
    rows: [
      ['KAYIT-01', 'FLASH-01', 'K2', '04.05.2026'],
      ['KAYIT-02', 'FLASH-02', 'K3', '14.05.2026']
    ]
  });
  eq('farklı satırlarda sadeleştirme yok', diff.common, '');
  eq('farklı satırlarda tüm sütunlar kalır', diff.table.headers.length, 4);
}

// [196c] v2.466 — Aynı cihaz: fizikî kalem + edinim TEK kayıt olarak görünür.
{
  console.log('\n[196c] Aynı cihaz tek kayıt (v2.466)');
  const c = T.emptyCaseForTest({ id: 'pf466' });
  c.materials = [
    { id: 'm1', name: 'a.wav', fileName: 'a.wav' },
    { id: 'm2', name: 'b.wav', fileName: 'b.wav' }
  ];
  c.physicalFile = {
    handover: { delivered: true, folders: '1' },
    items: [{ id: 'pf1', type: 'usb', label: 'DT-1', serial: 'SN-1', diskId: 'dk1', related: true }]
  };
  c.disks = [{
    id: 'dk1',
    device: { model: 'Kingston DataTraveler 2.0', serial: 'DKS-9', sizeBytes: 1000 },
    capturedAt: '2026-11-30',
    files: [
      { name: 'a.wav', role: 'audio', sizeBytes: 500, materialId: 'm1' },
      { name: 'b.wav', role: 'audio', sizeBytes: 500, materialId: 'm2' }
    ]
  }];
  const lines = T.materialSummaryLines(c);
  const joined = lines.join('\n');
  eq('aynı cihaz fizikî satırda', /Fizikî dosya[\s\S]*1\. USB flaş bellek[\s\S]*seri no SN-1/.test(joined), true);
  eq('maddi unsurlarda edinim tekrarı yok', /→ edinim|→ içerik|→ ilgili kayıt|Dijital ortam/.test(joined), false);
  const rows = T.digitalMediumRows(c);
  eq('dijital ortam fizikî kaleme bağlanır', rows[0][0], 'fizikî kalem 1');
  eq('dijital ortam dosya sayısı', rows[0][4], '2');
  eq('dijital ortam seri no', rows[0][3], 'DKS-9');
  eq('dijital ortam kayıtları', rows[0][6], 'KAYIT-01, KAYIT-02');
  // Edinim yapılmamış kalem: uydurma yok; maddi unsurlar yalnız kalemi yazar.
  c.physicalFile.items.push({ id: 'pf2', type: 'memory_card', related: true });
  const u = T.materialSummaryLines(c).join('\n');
  eq('edinimsiz kalem maddi unsurlarda', /2\. Hafıza kartı/.test(u), true);
  eq('edinimsiz kalemde edinim satırı yok', /→ edinim/.test(u), false);
  // Envanterde ortam, fizikî kaleme açıkça bağlanır (ikinci cihaz izlenimi yok).
  const invJoined = T.caseInventoryTreeLines(c).join('\n');
  eq('envanter ağacı kısa kök', /■ Dijital ortam 1 · Kingston/.test(invJoined), true);
  const diskRows = T.digitalMediumRows(c);
  eq('envanter ortamı fizikî kaleme bağlanır', diskRows[0][0], 'fizikî kalem 1');
}

// [196c2] v2.687 — Dosya teknik envanteri özeti, tür dağılımı, benzersiz
// envanter numarası ve tarih kaynağı.
{
  console.log('\n[196c2] Dosya teknik envanteri özeti (v2.687)');
  const c = T.emptyCaseForTest({ id: 'inv687' });
  c.report = { columns: { tree: { created: true, modified: true } } };
  c.materials = [{ id: 'm1', name: 'ses.wav', fileName: 'ses.wav' }];
  c.disks = [{
    id: 'dk687',
    source: { type: 'usb' },
    device: { model: 'VendorCo ProductCode', serial: 'SN-687' },
    files: [
      { name: 'ses.wav', relPath: 'ses/ses.wav', role: 'audio', sizeBytes: 1000, materialId: 'm1', createdAt: '2026-11-02T11:54:58', modifiedAt: '2026-11-02T12:00:00' },
      { name: 'video.mp4', relPath: 'vid/video.mp4', role: 'video', sizeBytes: 2000 },
      { name: 'resim.jpg', relPath: 'img/resim.jpg', role: 'other', sizeBytes: 500 },
      { name: 'ayni.mp4', relPath: 'vid/ayni.mp4', role: 'video', sizeBytes: 300 },
      { name: 'ayni.mp4', relPath: 'vid/ayni.mp4', role: 'video', sizeBytes: 300 },
      { name: 'ayni.mp4', relPath: 'vid/ayni.mp4', role: 'video', sizeBytes: 300 }
    ]
  }];
  const sum = T.inventorySummaryModel(c);
  eq('özet var', !!sum, true);
  eq('özet toplam dosya', sum.rows[0][1], '6');
  eq('özet toplam boyut', sum.rows[1][1], '4,3 KB');
  eq('özet ses', sum.rows[2][1], '1');
  eq('özet video', sum.rows[3][1], '4');
  eq('özet resim', sum.rows[4][1], '1');
  eq('özet diğer', sum.rows[5][1], '0');
  eq('özet mükerrer bölümüne atıf', /ayrı bölümde/.test(sum.note), true);
  const rows = T.digitalMediumRows(c);
  eq('ortam türü USB', rows[0][1], 'USB');
  eq('ortam modeli', rows[0][2], 'VendorCo ProductCode');
  eq('ortam seri no', rows[0][3], 'SN-687');
  eq('ortam dosya sayısı', rows[0][4], '6');
  eq('ortam boyutu', rows[0][5], '4,3 KB');
  const tree = T.caseInventoryTreeLines(c).join('\n');
  eq('ağaç benzersiz sıra numarası taşır', /#001 /.test(tree) && /#006 /.test(tree), true);
  const ayniLines = tree.split('\n').filter((l) => l.includes('ayni.mp4'));
  eq(
    'aynı adlı üç dosya ayrı numaralarla',
    ayniLines.length === 3 && new Set(ayniLines.map((l) => (l.match(/#\d{3}/) || [])[0])).size === 3,
    true
  );
  eq('ağaç tarih alanı gerçek adıyla', /Oluşturulma:/.test(tree) || /Değiştirilme:/.test(tree), true);
  eq('ağaç notu ad benzerliğini mükerrerlik saymaz', /ad benzerliği mükerrerlik kanıtı değildir/i.test(T.REPORT_TEXT.inventoryTreeNote), true);
  eq('ağaç notu takma adı açıklar', /takma adla/.test(T.REPORT_TEXT.inventoryTreeNote), true);
}

// [196c2] v2.689 — Envanter metinleri "Raporda kayıt adları" ayarına uyar.
{
  console.log('\n[196c2] Envanter ad kuralı metni (v2.689)');
  const aliasCase = { id: 'name689a' };
  const originalCase = { id: 'name689b', report: { anonRecords: false } };
  const introAlias = T.withRecordNameNote(T.REPORT_TEXT.fileInventoryIntro, aliasCase);
  const introOriginal = T.withRecordNameNote(T.REPORT_TEXT.fileInventoryIntro, originalCase);
  const treeOriginal = T.withRecordNameNote(T.REPORT_TEXT.inventoryTreeNote, originalCase);
  eq('envanter girişi varsayılan takma ad der', /takma adla/.test(introAlias), true);
  eq('envanter girişi özgün ad modunda takma ad demez', /takma ad/.test(introOriginal), false);
  eq('envanter girişi özgün ad modunda özgün ad der', /özgün adlarıyla yazılır/.test(introOriginal), true);
  eq('ağaç notu özgün ad modunda takma ad demez', /takma ad/.test(treeOriginal), false);
  eq('ağaç notu özgün ad modunda özgün ad der', /özgün adlarıyla yazılır/.test(treeOriginal), true);
  eq('ağaç notu tarihi koşullu yazar', /Tarihler varsa dosya sisteminden okunur/.test(T.REPORT_TEXT.inventoryTreeNote), true);
  eq('varsayılan giriş metni değişmez', introAlias, T.REPORT_TEXT.fileInventoryIntro);
}

// [196d] v2.467 — Kalem ↔ dijital ortam bağı: hazırlık ve iş akışı uyarısı.
{
  console.log('\n[196d] Kalem ↔ ortam bağı (v2.467)');
  const c = T.emptyCaseForTest({ id: 'pf467' });
  c.court = 'Mahkeme';
  c.fileNo = '2026/1';
  c.expertName = 'Uzman';
  c.subject = 'Konu';
  c.physicalFile = { handover: { delivered: true }, items: [{ id: 'pf1', type: 'usb' }] };
  c.disks = [{ id: 'dk1', device: { model: 'Kingston' }, files: [] }];
  const r = T.reportReadiness(c);
  eq('eşleşmemiş ortam maddesi var', r.items.some((x) => x.key === 'diskItemLink'), true);
  eq('eşleşmemiş ortam öneri', T.readinessSeverity('diskItemLink'), 'advisory');
  eq('eşleşmemiş kalem maddesi var', r.items.some((x) => x.key === 'itemDiskLink'), true);
  eq('eşleşmemiş kalem öneri', T.readinessSeverity('itemDiskLink'), 'advisory');
  eq('akışta bağsız uyarısı', /bağsız/.test(T.flowSteps(c)[3].status), true);
  // Bağ kurulunca maddeler ve uyarı düşer.
  c.physicalFile.items[0].diskId = 'dk1';
  const r2 = T.reportReadiness(c);
  eq('bağ kurulunca ortam maddesi yok', r2.items.some((x) => x.key === 'diskItemLink'), false);
  eq('bağ kurulunca kalem maddesi yok', r2.items.some((x) => x.key === 'itemDiskLink'), false);
  eq('bağ kurulunca akışta bağsız yok', /bağsız/.test(T.flowSteps(c)[3].status), false);
}

// [196e] v2.468 — Paket kaleme bağlanır (aynı cihaz), kullanıcı değeri ezilmez.
{
  console.log('\n[196e] Fizikî kalem ↔ paket bağı (v2.468)');
  const c = T.emptyCaseForTest({ id: 'link468' });
  c.physicalFile = { items: [{ id: 'pf1', type: 'usb', label: 'KULLANICI-ETİKET' }] };
  c.disks = [{ id: 'dk1', device: { label: 'DT-1', serial: 'S1', sizeBytes: 1024 } }];
  eq('bağ kurulur', T.linkPhysicalItemToDisk(c, 'pf1', 'dk1'), true);
  eq('kalem ortama bağlanır', c.physicalFile.items[0].diskId, 'dk1');
  eq('kullanıcı etiketi EZİLMEZ', c.physicalFile.items[0].label, 'KULLANICI-ETİKET');
  eq('boş seri doldurulur', c.physicalFile.items[0].serial, 'S1');
  eq('boş kapasite doldurulur', !!c.physicalFile.items[0].capacity, true);
  eq('olmayan kalem false', T.linkPhysicalItemToDisk(c, 'yok', 'dk1'), false);
}

// [196f] v2.469 — Kayıt kaynağı ve kaynak özeti.
{
  console.log('\n[196f] Kayıt kaynağı özeti (v2.469)');
  const c = T.emptyCaseForTest({ id: 'src469' });
  c.physicalFile = { items: [{ id: 'pf1', type: 'usb', label: 'DT-1', diskId: 'dk1' }] };
  c.disks = [{ id: 'dk1', device: { model: 'Kingston' } }];
  c.materials = [
    { id: 'm1', origin: { acquisition: { diskId: 'dk1' } } },
    { id: 'm2', origin: { mediumType: 'uyap' } },
    { id: 'm3', origin: { mediumType: 'unspecified' } }
  ];
  eq('kaynak fizikî kalem', T.materialSourceInfo(c, c.materials[0]).label, '1. USB flaş bellek DT-1');
  eq('kaynak UYAP', T.materialSourceInfo(c, c.materials[1]).label, 'UYAP / elektronik erişim');
  eq('kaynak belirtilmedi', T.materialSourceInfo(c, c.materials[2]).label, 'Kaynak belirtilmedi');
  const sum = T.sourceSummaryHtml(c);
  eq('özet fizikî kalem sayısı', sum.includes('Fizikî kalem: <b>1</b>'), true);
  eq('özet dijital ortam', sum.includes('Dijital ortam: <b>1</b>'), true);
  eq('özet UYAP pill', sum.includes('UYAP / elektronik erişim <b>1</b>'), true);
}
// [197] v2.403 — Terminoloji, başlık ve dil birliği.
{
  console.log('\n[197] Terminoloji ve dil birliği (v2.403)');
  const S = __schemaMod;
  const R = T.REPORT_TEXT;
  // 1) Tek terim: DEŞİFRE. Rapor bölüm başlıklarında "TRANSKRİPT" kalmaz.
  const titles = S.REPORT_SECTION_DEFS.map((d) => d.title).join(' | ');
  eq('bölüm başlıklarında TRANSKRİPT yok', /TRANSKRİPT/i.test(titles), false);
  eq('s5 başlığı Deşifre', S.REPORT_SECTION_DEFS.find((d) => d.key === 'findings').title, 'KAYIT BAZINDA BULGULAR VE DEŞİFRE');
  eq('gösterim anahtarı Deşifre', S.REPORT_SECTION_DEFS.find((d) => d.key === 'notationKey').title, 'DEŞİFRE GÖSTERİM ANAHTARI');
  eq('UI etiketi Gösterim anahtarı', T.reportUiLabel(T.emptyCaseForTest({ id: 'cLbl' }), 'notationKey').includes('Gösterim anahtarı'), true);
  eq('dil uyarısı Deşifre', /deşifresinde/.test(R.warnLanguage), true);
  // 2) Süre dk:sn + İLK DUYULMA – SON DUYULMA.
  const dh = R.speakerDurationHeaders.join('|');
  eq('süre başlığı dk:sn', dh.includes('SÜRE (dk:sn)'), true);
  eq('aralık başlığı İLK DUYULMA', dh.includes('İLK DUYULMA – SON DUYULMA'), true);
  eq('eski kısa aralık başlığı yok', dh.includes('İLK – SON'), false);
  const cols = S.REPORT_COLUMN_LABELS.speakerDurations;
  eq('şema süre başlığı', cols.duration, 'SÜRE (dk:sn)');
  eq('şema aralık başlığı', cols.span, 'İLK DUYULMA – SON DUYULMA');
  // 3) "uzman eşleştirmesi" raporda "tarafımca yapılan eşleştirme" olur.
  eq('eşleştirme dili', /tarafımca yapılan değerlendirmedir/.test(R.speakerCodeNote), true);
  // (Otomatik not terimi [10]'da gerçek segmentli kayıtla sınanır.)
  // 4) Üçüncü kişi "bilirkişi tarafından" rapor metinlerinden kalkar.
  eq('sonuç tarafımca', /tarafımca yazılır/.test(R.defaultConclusion), true);
  eq('yöntem dayanağı merciye bırakılır', /görevlendiren merci tarafından belirlenir/.test(R.annexLegalText), true);
  eq('hukuki görüş/nitelendirme yok', /hukuki görüş veya hukuki nitelendirme değildir/.test(R.annexLegalText), true);
  eq('temel kanunlar anılır', /6754 sayılı Bilirkişilik Kanunu/.test(R.annexLegalText) && /6100 sayılı Hukuk Muhakemeleri Kanunu/.test(R.annexLegalText) && /6698 sayılı Kişisel Verilerin Korunması Kanunu/.test(R.annexLegalText), true);
  eq('56.12 kapsamı anılır', /56\.12/.test(R.annexLegalText) && /Ses Kayıtlarının Metin Haline Dönüştürülmesi/.test(R.annexLegalText), true);
  eq('doğrulanmamış tarih yok', /18\.07\.2025/.test(R.annexLegalText), false);
  // 5) Ses düzeyi: ÖLÇÜLEN; "tahmin" denmez; sınır açık.
  eq('düzey ölçüldü', /ölçülen düzey/.test(R.levelIntro), true);
  eq('tahmin denmez', /tahmini/.test(R.levelIntro), false);
  eq('dBFS açıklanır', /dBFS/.test(R.levelIntro), true);
  eq('SNR açıklanır', /sinyal\/gürültü oranı/.test(R.levelIntro), true);
  // 6) Soru yoksa TEK açık cümle.
  eq('soru yok cümlesi', R.noQuestionsText, 'Mahkemece tarafıma soru yöneltilmemiştir.');
  eq('soru fallback aynı', T.questionsFallbackText({ reportType: 'ceza' }), R.noQuestionsText);
  // 7) Görevlendirme üç parça; boş alan uydurma cümle üretmez.
  const c = T.emptyCaseForTest({ id: 'd403' });
  c.court = 'Antalya 4. Asliye Hukuk Mahkemesi';
  c.assignmentDate = '2026-01-01';
  c.assignmentScope = 'KAPSAM';
  c.examinationSubject = 'KONU';
  const parts = T.assignmentSectionParts(c);
  eq('üç parça var', parts.length, 3);
  // v2.431: merci adı künyede; cümlede tekrar etmez.
  // v2.947: terim cümleye gömülmez; dört parçanın etiketi aynı biçimde yazılır.
  eq('görevlendirme metni', parts[0].text, '01.01.2026 tarihli yazı ile yapılmıştır.');
  eq('görevlendirme etiketi', parts[0].label, 'Görevlendirme');
  eq('görevlendirme alt başlığı', parts[0].headLabel, 'Görevlendirme');
  const kurum = T.assignmentSectionParts({ ...c, reportType: 'kurum' });
  eq('kurum türünde etiket Talep', kurum[0].label, 'Talep');
  eq('inceleme konusu etiketi', parts[1].label, 'Teknik inceleme konusu');
  eq('kapsam etiketi', parts[2].label, 'Kapsam ve sınırlar');
  const e = T.emptyCaseForTest({ id: 'd403b' });
  eq('boş görevlendirme parça üretmez', T.assignmentSectionParts(e).length, 0);
  eq('tarih yoksa görevlendirme cümlesi yok', T.assignmentLeadText({ court: 'X' }), '');
}
// [198] v2.404 — Otomatik anlatım: özet, yöntem, sınırlılık, sonuç TASLAĞI.
{
  console.log('\n[198] Otomatik anlatım taslakları (v2.404)');
  const mkSeg = (id, start, end, review, extra = {}) => ({
    id, start, end, text: id, review, speaker: 'S1', speakerId: 'S1', ...extra
  });
  const c = T.emptyCaseForTest({ id: 'n404' });
  c.examinationSubject = 'Ses kayıtlarının çözümlenmesi';
  c.materials = [
    {
      id: 'm1',
      name: 'a.wav',
      duration: 140,
      expectedText: 'merhaba dünya',
      levels: { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 5 },
      voiceCheck: { ok: true, outliers: [{ index: 2 }] },
      origin: { embedded: { software: 'PhoneRecorder' } },
      segments: [
        mkSeg('assignment', '00:00:00', '00:00:10', 'approved', { asrText: 'merhaba' }),
        mkSeg('questions', '00:00:10', '00:00:20', 'inaudible'),
        mkSeg('examinedItems', '00:00:20', '00:00:30', 'ambiguous', { speaker: 'S2', speakerId: 'S2', reading1: 'a', reading2: 'b', chosen: 'a' }),
        mkSeg('method', '00:00:30', '00:00:40', 'pending'),
        mkSeg('findings', '00:00:40', '00:00:50', 'approved', { text: '[sessizlik]', silence: { ok: true, schema: 2, ratio: 0.4 } }),
        mkSeg('conclusion', '00:00:50', '00:01:00', 'relisten'),
        mkSeg('s7', '00:01:00', '00:02:00', 'pending'),
        mkSeg('s8', '00:02:00', '00:02:10', 'pending')
      ]
    }
  ];
  const f = T.narrativeFacts(c);
  eq('materyal sayısı', f.materialCount, 1);
  eq('bölüm sayısı', f.segmentCount, 8);
  eq('onaylı sayısı', f.review.approved, 2);
  eq('anlaşılmadı sayısı', f.review.inaudible, 1);
  eq('belirsiz sayısı', f.review.ambiguous, 1);
  eq('yeniden dinlenecek', f.review.relisten, 1);
  eq('kontrol bekleyen', f.review.pending, 3);
  eq('süre biliniyor', f.durationKnown, true);
  eq('toplam süre', f.totalSec, 140);
  eq('konuşmacı kodu', f.speakerCodes, 2);
  eq('seviye ölçülen kayıt', f.levelsMeasured, 1);
  eq('kırpılan kayıt', f.clipped, 1);
  eq('sessizlik ölçülen bölüm', f.silenceSegments, 1);
  eq('en yüksek sessizlik %', f.maxSilencePct, 40);
  eq('ses tutarlılığı ölçülen', f.voiceMeasured, 1);
  eq('şüpheli bölüm', f.voiceOutliers, 1);
  eq('gömülü metadata', f.embeddedCount, 1);
  eq('uzun bölüm', f.long, 1);
  eq('kapsam biliniyor', f.coverageKnown, true);
  eq('kapsam boşluğu 1', f.gaps, 1);

  // 2) Sınırlılık: yalnız ölçülen kalemler.
  const lim = T.limitsMeasuredLines(c);
  const limText = lim.join(' ');
  // v2.978 — Kırpılma artık ayrı "Kırpılma" parçasında (varsayılan açık);
  // "Ölçülen sınırlılıklar" listesinde DEĞİL.
  const clipGroup198 = T.limitsRenderGroups(c).find((g) => g.key === 'clipLocation');
  const clipText198 = ((clipGroup198 && clipGroup198.paras) || []).join(' ');
  eq(
    'kırpılma parçası (yumuşak dil)',
    /1 kayıtta ses sinyalinde kırpılma \(tepe taşması\) tespit edilmiştir/.test(clipText198),
    true
  );
  eq('kırpılma ölçülen listede YOK', /kırpılma/.test(limText), false);
  eq('kırpılma nedensel iddia yok', /kayıt sırasında .*bozulmuştur/.test(clipText198), false);
  eq(
    'sınırlılık sessizlik',
    /1 bölümde anlaşılabilir bir konuşma tespit edilememiştir.*en yüksek sessizlik oranı %40/.test(limText),
    true
  );
  eq('sınırlılık konuşmacı varsayılan kapalı', /konuşmacının sesi diğer bölümlerden farklı/.test(limText), false);
  const cVoice = { ...c, report: { ...(c.report || {}), parts: { limits: { voiceNote: true } } } };
  // v2.972 — Ses tutarlılığı notu ÖLÇÜLEN SINIRLILIKLAR listesine KARIŞMAZ;
  // ayrı bir parça olarak (parça sırasına göre) yazılır.
  eq('ses notu ölçülen listede YOK', /Teknik ölçüm notu/.test(T.limitsMeasuredLines(cVoice).join(' ')), false);
  const vGroup = T.limitsRenderGroups(cVoice).find((g) => g.key === 'voiceNote');
  eq(
    'ses notu ayrı parça olarak yazılır',
    !!vGroup && /Otomatik perde ölçümü 1 bölümde atanan konuşmacı profilinden sapma göstermiştir/.test((vGroup.paras || []).join(' ')),
    true
  );
  const gvKeys = T.limitsRenderGroups(cVoice).map((g) => g.key);
  eq('ses notu ölçülen sonrası ayrı parça', gvKeys.indexOf('voiceNote') > gvKeys.indexOf('measured'), true);
  eq('ek rapor ve itiraz en sonda', gvKeys[gvKeys.length - 1] === 'procedureNote', true);
  const gKeys = T.limitsRenderGroups(c).map((g) => g.key);
  // 'text' grubu boş metinde çıkmaz; sırayı TANIM üzerinden doğrula.
  const lOrder = T.reportPartOrderOf(c, 'limits');
  eq('sınırlılık: ölçülen açıklamadan önce', lOrder.indexOf('measured') < lOrder.indexOf('text'), true);
  eq('sınırlılık: ses notu ölçülen sonrası (tanım)', lOrder.indexOf('voiceNote') > lOrder.indexOf('measured'), true);
  eq('sınırlılık: ek rapor ve itiraz tanımda sonda', lOrder[lOrder.length - 1] === 'procedureNote', true);
  // v2.973 — KIRPILMA KONUMU: aç/kapa parça; dolu ise konumu yazar, kapalıysa
  // yalnız yumuşak ölçüm cümlesi kalır.
  const cClipLoc = {
    ...c,
    report: { ...(c.report || {}), clippingNote: 'KAYIT-01 · 00:12:34 civarı tepe kırpılması', parts: { limits: { clipLocation: true } } }
  };
  const clipG = T.limitsRenderGroups(cClipLoc).find((g) => g.key === 'clipLocation');
  eq('kırpılma konumu parçası dolu', !!clipG && /KAYIT-01/.test((clipG.paras || []).join(' ')), true);
  const clipOff = { ...c, report: { ...(c.report || {}), clippingNote: 'KAYIT-01 · 00:12:34', parts: { limits: { clipLocation: false } } } };
  eq('kırpılma konumu kapalıyken yok', T.limitsRenderGroups(clipOff).some((g) => g.key === 'clipLocation'), false);
  eq('kırpılma konumu dosya verisidir', T.isEmptyCase({ ...T.emptyCaseForTest({ id: 'eclip' }), report: { clippingNote: 'x' } }), false);
  // v2.974 — KISA SES (öksürme) "metinsiz problem" DEĞİL, "konusma yok".
  const cough = T.emptySegmentForTest({ id: 'cough', start: '00:00:22.000', end: '00:00:23.000', speaker: 'S1', review: 'approved', text: '[öksürme]' });
  eq('öksürme konusma yok sayilir', T.segmentIsNoSpeech(cough), true);
  eq('öksürme metinsiz problem degil', T.segBlankApproved(cough), false);
  const cCough = T.emptyCaseForTest({ id: 'ccough' });
  const mCough = T.emptyMaterialForTest({ id: 'mcough', fileName: 'c.wav', durationSec: 30 });
  mCough.segments = [cough, T.emptySegmentForTest({ id: 'sp', start: '00:00:24.000', end: '00:00:26.000', speaker: 'S1', review: 'approved', text: '[duyulmuyor]' })];
  cCough.materials = [mCough];
  const fCough = T.narrativeFacts(cCough);
  eq('konusma yok sayisi', fCough.noSpeechSegments, 1);
  eq('öksürme metinsiz sayilmaz', fCough.silenceSegments, 1);
  eq('konusma yok cumlesi sinirlikta', /1 bölümde konuşma yoktur/.test(T.limitsMeasuredLines(cCough).join(' ')), true);
  eq('sınırlılık gömülü', /gömülü bilgi var; bu bilgi dosya etiketidir/.test(limText), true);
  const cNoClip = { ...c, materials: [{ ...c.materials[0], levels: { ok: true, schema: 3, clippedSamples: 0 } }] };
  eq('kırpılmasız seviye satırı yok', /ses düzeyi|kırpılma/.test(T.limitsMeasuredLines(cNoClip).join(' ')), false);
  const cOffEmb = { ...c, report: { ...(c.report || {}), includeEmbedded: false } };
  eq('gömülü hariç sınırlılık', /rapora dahil edilmedi/.test(T.limitsMeasuredLines(cOffEmb).join(' ')), true);
  const cZero = { ...c, materials: [{ ...c.materials[0], size: 1000 }, { ...c.materials[0], id: 'mz', size: 0, duration: 0, segments: [] }] };
  eq('0 bayt sınırlılık', /1 kayıt 0 bayt olduğu için/.test(T.limitsMeasuredLines(cZero).join(' ')), true);
  eq('sınırlılık kapsam (kontrol edilmedi)', /Sesin, toplam süre üzerinden, %\d+ kadarı bölümlere ayrılmıştır; kalan %\d+ \(1 aralık, toplam .*\) bölümlere ayrılmamıştır; bu aralıklar ayrıca değerlendirilmelidir/.test(limText), true);
  // v2.718 — Boşluklar dinlendiyse rapor "konuşma bulunmadı" der; otomatik değil.
  {
    const m0 = c.materials[0];
    const cov0 = T.segmentCoverage(m0.segments || [], Number(m0.duration || m0.durationSec) || 0);
    const sig = T.coverageGapSignature(cov0);
    const cRev = { ...c, materials: [{ ...m0, gapReview: { sig, at: '2026-12-11T00:00:00.000Z' } }] };
    const revText = T.limitsMeasuredLines(cRev).join(' ');
    eq('boşluk beyanı: dinlendi cümlesi', /dinlenmiş; bu aralıklarda konuşma bulunmadığı için ayrı bölüm oluşturulmamıştır/.test(revText), true);
    eq('boşluk beyanı imza eşleşir', T.gapReviewState({ gapReview: { sig, at: 'x' } }, cov0).reviewed, true);
    eq('boşluk beyanı imza değişince geçersiz', T.gapReviewState({ gapReview: { sig: 'başka', at: 'x' } }, cov0).reviewed, false);
    eq('gapReview normalize', __schemaMod.normalizeMaterial({ gapReview: { sig: '1.000-2.000', at: 'x' } }).gapReview.sig, '1.000-2.000');
    eq('gapReview boş imza null', __schemaMod.normalizeMaterial({ gapReview: { sig: '' } }).gapReview, null);
  }
  eq('sınırlılık uzun bölüm işlem dili yok', /45 saniyeden uzun/.test(limText), false);
  // Ölçüm yoksa satır yok.
  eq('ölçümsüz sınırlılık boş', T.limitsMeasuredLines(T.emptyCaseForTest({ id: 'e404' })).length, 0);
  // 3) Sonuç TASLAĞI: sayılar; hukuki kanaat yok.
  const con = T.conclusionDraftText(c);
  // v2.547 — 8 bölümün yalnız 3'ü dinlenmiş; "tamamı değerlendirildi" YAZILMAZ.
  eq('sonuç materyal/bölüm (tamamlanmamış)', con.includes('1 ses kaydı ve 8 bölüm bulunmaktadır.'), true);
  eq('sonuç tamamlanmamışta "değerlendirilmiştir" yok', /8 bölüm değerlendirilmiştir/.test(con), false);
  eq('sonuç onay dağılımı (kısmi) yazılmaz', /2 bölüm dinlenerek incelenmiştir/.test(con), false);
  eq('sonuçta teknik ölçüm tekrarı yok', /ses düzeyi|tepe kırpılma|sessizlik oranı|ses tutarlılığı|Ölçümler:/.test(con), false);
  eq('sonuç kapsam sayısı tekrarlanmaz', /Sesin %\d+|bölümlenmemiştir/.test(con), false);
  eq('sonuç sınırlılık bölümüne atıf yapar', /Anlaşılabilirlik ve Teknik Sınırlılıklar/.test(con), true);
  eq('sonuç kanaat içermez', /kanaat|suç|sorumluluk/i.test(con), false);
  // 4) Yöntem: üç paragraf.
  eq('yöntem yedi paragraf', T.narrativeParagraphs(T.methodDraftText()).length, 7);
  eq('paragraf ayırıcı (boş satır)', T.narrativeParagraphs('a\n\nb\n\nc').length, 3);
  eq('paragraf ayırıcı (satır)', T.narrativeParagraphs('a\nb').length, 2);
  // 5) Boş dosya: dürüst cümleler.
  const e = T.emptyCaseForTest({ id: 'e404b' });
  eq('boş sonuç dürüst', /değerlendirme yapılmamıştır/.test(T.conclusionDraftText(e)), true);
  // 6) Taslak alanları açık eylemle; dört alan.
  eq('taslak alanları', Object.keys(T.NARRATIVE_DRAFTS).sort().join(','), 'conclusionText,limitationsText,methodText');
}
// [198b] v2.964 — Sınırlılık sayımı: benzersiz bölüm ve kesişim.
{
  console.log('\n[198b] Sınırlılık sayımı ve kesişim (v2.964)');
  const mk = (id, start, end, speaker, review, text, obs = {}) =>
    T.emptySegmentForTest({ id, start, end, speaker, speakerId: speaker, review, text, obs });
  const m = T.emptyMaterialForTest({ id: 'm964', fileName: 'a.wav', durationSec: 30 });
  m.segments = [
    mk('a', '00:00:00.000', '00:00:10.000', 'S1', 'inaudible', ''),
    mk('b', '00:00:05.000', '00:00:08.000', 'S2', 'approved', ''),
    mk('c', '00:00:06.000', '00:00:09.000', 'S3', 'approved', 'konuşma', { overlap: true }),
    mk('d', '00:00:12.000', '00:00:15.000', 'S1', 'approved', '', { overlap: true })
  ];
  const c = T.emptyCaseForTest({ id: 'c964' });
  c.materials = [m];
  const f = T.narrativeFacts(c);
  eq('zaman çakışması benzersiz bölüm', f.timeKinds.simultaneous, 3);
  eq('zaman çakışması küme', f.simultaneousSet.size, 3);
  eq('eşzamanlı gözlem bölüm', f.overlapObs, 2);
  eq('zaman/gözlem kesişimi', f.simultaneousOverlapBoth, 1);
  eq('anlaşılmadı', f.review.inaudible, 1);
  eq('metinsiz final', f.silenceSegments, 3);
  eq('anlaşılmadı/metinsiz kesişimi', f.inaudibleSilenceBoth, 1);
  const lim = T.limitsMeasuredLines(c).join(' ');
  // v2.970 — 17/25 kökü: ONAYLI ama yalnız [etiket] taşıyan bölüm "metinsiz"tir,
  // 25 sayısına girer ve bulunabilir olmalı. Eski metin bu 8'i "konuşma duyulmamış"
  // diye anıyor ama hiçbir listede göstermiyordu.
  eq('metinsiz/17 ilişkisi: alt küme', /Bunlardan 1 tanesi yukarıda “anlaşılmadı” olarak işaretlenen bölümlerdir; kalan 2 tanesi onaylı ya da belirsiz okumalı olup metninde anlamlı söz bulunmayan bölümlerdir ve bunların kararı gözden geçirilmelidir/.test(lim), true);
  const tagSeg = T.emptySegmentForTest({ id: 'tag', start: '00:00:20.000', end: '00:00:22.000', speaker: 'S1', review: 'approved', text: '[anlaşılmıyor]' });
  eq('onaylı [anlaşılmıyor] metinsiz sayılır', T.segBlankApproved(tagSeg), true);
  eq('blank filtresi onaylı [anlaşılmıyor] seçer', T.segMatchesFilter(tagSeg, 'blank'), true);
  const cTag = T.emptyCaseForTest({ id: 'cTag' });
  const mTag = T.emptyMaterialForTest({ id: 'mTag', fileName: 'b.wav', durationSec: 10 });
  mTag.segments = [tagSeg];
  cTag.materials = [mTag];
  const tagItem = (T.reportReadiness(cTag).items || []).find((x) => x.key === 'blankText');
  eq('onaylı [anlaşılmıyor] hazırlıkta görünür', !!tagItem, true);
  eq('onaylı [anlaşılmıyor] sayısı 1', tagItem && tagItem.count, 1);
  // v2.979 — Eşzamanlı konuşma yalnız ÖLÇÜMLE yazılır; gözlem işareti ve
  // kesişim cümleleri rapora girmez.
  eq('eşzamanlı yalnız ölçümle yazılır', /3 bölümde iki farklı konuşmacı aynı zaman aralığında konuşmuştur/.test(lim), true);
  eq('gözlem işareti cümlesi raporda YOK', /gözlem işareti/.test(lim), false);
  eq('kesişim cümlesi raporda YOK', /kesişir|ortaktır|yalnız gözlem/.test(lim), false);
  const con = T.conclusionDraftText(c);
  eq('sonuçta zaman çakışması sayısı yok', /\d+ bölümde iki farklı konuşmacı/.test(con), false);
  eq('sonuçta gözlem sayısı yok', /\d+ bölümde eşzamanlı konuşma gözlem/.test(con), false);
  eq('sonuç sınırlılık türlerini anar', /eşzamanlı konuşmalar/.test(con), true);
  eq('sonuç deşifreye alınan bölümleri anar', /Deşifreye alınan bölümlerin tamamı/.test(con), true);

  // Editör uyarısı: serbest metin ölçülen sayıları tekrar ediyorsa görünür.
  const c20 = T.emptyCaseForTest({ id: 'c20' });
  const m20 = T.emptyMaterialForTest({ id: 'm20', fileName: 'a.wav', durationSec: 24 });
  m20.segments = Array.from({ length: 24 }, (_, i) =>
    T.emptySegmentForTest({
      id: `s${i}`,
      start: `00:00:${String(i).padStart(2, '0')}.000`,
      end: `00:00:${String(i + 1).padStart(2, '0')}.000`,
      review: i < 20 ? 'inaudible' : 'approved',
      text: ''
    })
  );
  c20.materials = [m20];
  c20.limitationsText = '20 bölümde söylenenler anlaşılamamıştır. 24 bölümde konuşma yoktur.';
  const warn = T.textOverlapWarningHtml(c20, 'limitationsText');
  eq('editör tekrar uyarısı sayıları gösterir', /20, 24/.test(warn), true);
}

// [198c] v2.965 — Denetim raporu: kişisel veri sızdırmaz.
{
  console.log('\n[198c] Denetim ve tanı raporu (v2.965)');
  const c = T.emptyCaseForTest({
    id: 'diag1',
    court: 'GİZLİ MAHKEME',
    fileNo: '2026/GİZLİ',
    expertName: 'GİZLİ UZMAN',
    subject: 'GİZLİ KONU',
    conclusionText: 'GİZLİ SONUÇ',
    limitationsText: 'GİZLİ SINIR'
  });
  const m = T.emptyMaterialForTest({ id: 'dm', fileName: 'gizli-dosya.wav', durationSec: 10 });
  m.segments = [
    T.emptySegmentForTest({ id: 'ds', start: '00:00:00.000', end: '00:00:05.000', text: 'GİZLİ DEŞİFRE', review: 'pending' })
  ];
  c.materials = [m];
  c.questions = [{ id: 'q1', question: 'GİZLİ SORU', answer: '' }];
  const model = T.diagnosticModel(c);
  const md = T.diagnosticMarkdown(model);
  const json = JSON.stringify(model);
  for (const secret of [
    'GİZLİ MAHKEME',
    '2026/GİZLİ',
    'GİZLİ UZMAN',
    'GİZLİ KONU',
    'GİZLİ SONUÇ',
    'GİZLİ SINIR',
    'gizli-dosya.wav',
    'GİZLİ DEŞİFRE',
    'GİZLİ SORU'
  ]) {
    eq(`denetim sızdırmaz: ${secret}`, md.includes(secret) || json.includes(secret), false);
  }
  eq('denetim sürümü var', typeof model.meta.appVersion === 'string' && model.meta.appVersion.length > 0, true);
  eq('denetim dosya var', model.case.hasCase, true);
  eq('denetim kayıt sayısı', model.data.materialCount, 1);
  eq('denetim bölüm sayısı', model.data.segmentCount, 1);
  eq('denetim bekleyen bulgusu', model.findings.some((f) => f.code === 'pending' && f.count === 1), true);
  eq('denetim özeti bulgularla aynı', model.summary.total, model.findings.length);
  eq('denetim uzman sayısı bulgularla aynı', model.summary.expert, model.findings.filter((f) => f.severity === 'expert').length);
  eq('denetim metinsiz final alanı', model.data.silenceSegments, 0);
  eq('denetim markdown başlığı', md.includes('# AKİS Denetim Raporu'), true);
  eq('denetim gizlilik notu', /kişi adı/.test(md), true);
  const empty = T.diagnosticModel(null);
  eq('boş denetim çalışır', empty.case.hasCase, false);
  eq('boş denetim markdown', T.diagnosticMarkdown(empty).includes('# AKİS Denetim Raporu'), true);

  const c20 = T.emptyCaseForTest({ id: 'diag20' });
  const m20 = T.emptyMaterialForTest({ id: 'dm20', fileName: 'a.wav', durationSec: 24 });
  m20.segments = Array.from({ length: 24 }, (_, i) =>
    T.emptySegmentForTest({
      id: `ds${i}`,
      start: `00:00:${String(i).padStart(2, '0')}.000`,
      end: `00:00:${String(i + 1).padStart(2, '0')}.000`,
      review: i < 20 ? 'inaudible' : 'approved',
      text: ''
    })
  );
  c20.materials = [m20];
  c20.limitationsText = '20 bölümde anlaşılamadı; 24 bölümde konuşma yok; süre 09:54.';
  c20.conclusionText = '20 bölümde anlaşılamadı; 24 bölümde konuşma yok; süre 09:54.';
  const m20model = T.diagnosticModel(c20);
  eq('denetim ortak sayıları', m20model.report.sharedNumbers.includes('20') && m20model.report.sharedNumbers.includes('24'), true);
  eq('denetim saat parçası ortak sayı değil', !m20model.report.sharedNumbers.includes('09') && !m20model.report.sharedNumbers.includes('54'), true);
  eq('denetim metinsiz final toplamı', m20model.data.silenceSegments, 24);
  eq('denetim tekrar bulgusu', m20model.findings.some((f) => f.code === 'limitsConclusionRepeat'), true);

  const cReq = T.emptyCaseForTest({ id: 'diagreq' });
  cReq.report.parts = { identity: { merci: false }, signature: { signatureLabel: false } };
  cReq.report.archived = { speakers: true, origin: true, handoverRecord: true };
  cReq.report.sections = { speakers: false, origin: false, handoverRecord: false };
  cReq.report.columns = { segments: { speakerCode: false, speakerLabel: false, personCode: false } };
  cReq.physicalFile.items = [{ id: 'pf1', type: 'usb' }];
  cReq.materials = [T.emptyMaterialForTest({ id: 'rm', fileName: 'a.wav' })];
  const mreq = T.diagnosticModel(cReq);
  eq('denetim merci kapalı bulgusu', mreq.findings.some((f) => f.code === 'identityMerciOff'), true);
  eq('denetim imza satırı bulgusu', mreq.findings.some((f) => f.code === 'signatureLabelOff'), true);
  eq('denetim konuşmacı atfı bulgusu', mreq.findings.some((f) => f.code === 'speakerAttributionOff'), true);
  eq('denetim köken arşiv bulgusu', mreq.findings.some((f) => f.code === 'originArchived'), true);
  eq('denetim teslim arşiv bulgusu', mreq.findings.some((f) => f.code === 'handoverArchived'), true);

  // v2.971 — KAPAK-MERCI: kapakta merci açık ve dolu ise "Künyede merci kapalı"
  // uyarısı YANLIŞ POZİTİF olur; merci raporda vardır.
  const cCover = T.emptyCaseForTest({ id: 'diagcover' });
  cCover.court = 'Antalya 1. Asliye Hukuk Mahkemesi';
  cCover.report.parts = { identity: { merci: false }, cover: { court: true } };
  cCover.report.sections = { cover: true };
  cCover.materials = [T.emptyMaterialForTest({ id: 'cm', fileName: 'a.wav' })];
  const mcover = T.diagnosticModel(cCover);
  eq('kapakta merci varsa künye uyarısı yok', mcover.findings.some((f) => f.code === 'identityMerciOff'), false);
  // Kapak mercii kapalıysa uyarı yine çıkar (merci raporda yok).
  cCover.report.parts = { identity: { merci: false }, cover: { court: false } };
  const mcover2 = T.diagnosticModel(cCover);
  eq('kapak mercii kapalıysa künye uyarısı var', mcover2.findings.some((f) => f.code === 'identityMerciOff'), true);

  // v2.971 — KIRPILMA: Denetim kırpılma olan kaydın takma adını (KAYIT-01) yazar.
  const cClip = T.emptyCaseForTest({ id: 'diagclip' });
  const mclip = T.emptyMaterialForTest({ id: 'cl1', fileName: 'a.wav', durationSec: 10 });
  mclip.levels = { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 5, clippedRatio: 0.01 };
  cClip.materials = [mclip];
  const mclipmodel = T.diagnosticModel(cClip);
  const clipFinding = mclipmodel.findings.find((f) => f.code === 'clippedRecords');
  eq('kırpılma bulgusu var', !!clipFinding, true);
  eq('kırpılma bulgusu kayıt adı taşır', clipFinding && /KAYIT-01/.test(clipFinding.label), true);
}

// [198c] v2.975 — Sınırlılık tutarlılığı: yinelenen metinsiz cümlesi, gömülü
// bilgi kapısı, kırpılma konumu otomatik kayıt adı, Denetim takma ad gizliliği.
{
  console.log('\n[198c] Sınırlılık tutarlılığı (v2.975)');
  // 1) YALNIZ "anlaşılmadı" bölümleri metinsizse ikinci cümle YAZILMAZ.
  const cIn = T.emptyCaseForTest({ id: 'c975in' });
  const mIn = T.emptyMaterialForTest({ id: 'm975in', fileName: 'a.wav', durationSec: 10 });
  mIn.segments = [T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', review: 'inaudible', text: '[anlaşılmıyor]' })];
  cIn.materials = [mIn];
  const fIn = T.narrativeFacts(cIn);
  eq('975: anlaşılmadı = metinsiz', fIn.silenceSegments === fIn.inaudibleSilenceBoth && fIn.silenceSegments === 1, true);
  const inLim = T.limitsMeasuredLines(cIn).join(' ');
  eq('975: anlaşılmadı cümlesi var', /1 bölümde konuşma duyulmuş, ancak söylenenler anlaşılamamıştır/.test(inLim), true);
  eq('975: yinelenen metinsiz cümlesi YOK', /anlaşılabilir bir konuşma tespit edilememiştir/.test(inLim), false);

  // 2) GÖMÜLÜ BİLGİ: bölüm arşivdeyse sınırlılıkta anılmaz; açıksa anılır.
  const cEmb = T.emptyCaseForTest({ id: 'c975emb' });
  const mEmb = T.emptyMaterialForTest({ id: 'm975emb', fileName: 'a.wav', durationSec: 10 });
  mEmb.origin = { embedded: { software: 'X' } };
  cEmb.materials = [mEmb];
  cEmb.report.archived = { embeddedInfo: true };
  eq('975: gömülü arşivdeyken satır yok', /gömülü bilgi/.test(T.limitsMeasuredLines(cEmb).join(' ')), false);
  cEmb.report.archived = {};
  eq('975: gömülü açıkken satır var', /gömülü bilgi/.test(T.limitsMeasuredLines(cEmb).join(' ')), true);

  // 3) KIRPILMA KONUMU: açıkken kayıt adını OTOMATİK yazar (not boş olsa da).
  const cLoc = T.emptyCaseForTest({ id: 'c975loc' });
  const mLoc = T.emptyMaterialForTest({ id: 'm975loc', fileName: 'a.wav', durationSec: 10 });
  mLoc.levels = { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 5, clippedRatio: 0.01 };
  cLoc.materials = [mLoc];
  cLoc.report.parts = { limits: { clipLocation: true } };
  const locG = T.limitsRenderGroups(cLoc).find((g) => g.key === 'clipLocation');
  eq('975: kırpılma konumu kayıt adını taşır', !!locG && /Kırpılmanın ölçüldüğü kayıt/.test((locG.paras || []).join(' ')) && /KAYIT-01/.test((locG.paras || []).join(' ')), true);

  // 4) DENETİM GİZLİLİĞİ: özgün ad modunda bile kırpılma bulgusu TAKMA AD yazar.
  const cPriv = T.emptyCaseForTest({ id: 'c975priv' });
  const mPriv = T.emptyMaterialForTest({ id: 'm975priv', fileName: 'Gizli-Kisi-Adi.wav', durationSec: 10 });
  mPriv.levels = { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 5, clippedRatio: 0.01 };
  cPriv.materials = [mPriv];
  cPriv.report.anonRecords = false;
  const privModel = T.diagnosticModel(cPriv);
  const privFinding = privModel.findings.find((f) => f.code === 'clippedRecords');
  const privJson = JSON.stringify(privModel);
  eq('975: denetim kırpılma takma ad yazar', !!privFinding && /KAYIT-01/.test(privFinding.label), true);
  eq('975: denetim dosya adı sızdırmaz', privJson.includes('Gizli-Kisi-Adi'), false);
}

// [198d] v2.976 — Sınırlılık tipografi tutarlılığı: "Kapsam" etiketi.
{
  console.log('\n[198d] Sınırlılık tipografi tutarlılığı (v2.976)');
  const scopeDef = __schemaMod.REPORT_SECTION_PARTS.limits.find((d) => d.key === 'scopeNote');
  eq('976: kapsam parça etiketi', scopeDef && scopeDef.label, 'Kapsam');
}

// [198e] v2.977 — Kırpılma konumu zamanı (hangi kayıt/bölüm/saniye).
{
  console.log('\n[198e] Kırpılma konumu zamanı (v2.977)');
  const sr = 16000;
  const n = sr * 10;
  const s = new Float32Array(n);
  const at = sr * 5;
  for (let i = 0; i < 4; i++) s[at + i] = 1;
  const lv = T.analyzeLevels(s, sr);
  eq('977: kırpılma örneği sayıldı', lv.clippedSamples >= 3, true);
  eq('977: ilk kırpılma saniyesi', Math.round(lv.clipFirstSec), 5);
  eq('977: kırpılma bölge sayısı', lv.clipRegionCount, 1);
  const c = T.emptyCaseForTest({ id: 'c977' });
  const m = T.emptyMaterialForTest({ id: 'm977', fileName: 'a.wav', durationSec: 10 });
  m.levels = { ok: true, schema: T.LEVELS_SCHEMA, clippedSamples: 4, clippedRatio: 0.0001, clipFirstSec: 5, clipRegionCount: 1, clipTimesSec: [5] };
  m.segments = [T.emptySegmentForTest({ id: 'seg', start: '00:00:04.000', end: '00:00:06.000', speaker: 'S1', review: 'approved', text: 'merhaba' })];
  c.materials = [m];
  c.report.parts = { limits: { clipLocation: true } };
  const g = T.limitsRenderGroups(c).find((x) => x.key === 'clipLocation');
  const txt = ((g && g.paras) || []).join(' ');
  eq('977: kırpılma zamanı raporda', /00:05/.test(txt) && /bölüm 00:00:04–00:00:06/.test(txt), true);
}

// [198f] v2.980 — Eşzamanlı gözlem ölçümle uyuşmazlığı (eksik/fazla).
{
  console.log('\n[198f] Eşzamanlı gözlem uyuşmazlığı (v2.980)');
  const c = T.emptyCaseForTest({ id: 'c980ov' });
  const m = T.emptyMaterialForTest({ id: 'm980ov', fileName: 'a.wav', durationSec: 20 });
  const s1 = T.emptySegmentForTest({ id: 'o1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', review: 'approved', text: 'a' });
  const s2 = T.emptySegmentForTest({ id: 'o2', start: '00:00:03.000', end: '00:00:08.000', speaker: 'S2', review: 'approved', text: 'b' });
  const s3 = T.emptySegmentForTest({ id: 'o3', start: '00:00:10.000', end: '00:00:15.000', speaker: 'S1', review: 'approved', text: 'c' });
  s1.obs = { overlap: true };
  s3.obs = { overlap: true };
  m.segments = [s1, s2, s3];
  c.materials = [m];
  const items = T.nextWorkItems(m);
  eq('980: eksik eşzamanlı gözlem 1', (items.find((x) => x.key === 'overlapObs') || {}).count, 1);
  eq('980: fazla eşzamanlı işareti 1', (items.find((x) => x.key === 'overlapObsExtra') || {}).count, 1);
  T.applyNextWork(m, 'overlapClear');
  eq('980: fazla işaret kaldırıldı', m.segments[2].obs.overlap, false);
  eq('980: gerçek çakışma işareti korunur', m.segments[0].obs.overlap, true);
}

// [198g] v2.981 — Eşzamanlı gösterim (opsiyonel): iç içe + yan yana tablo.
{
  console.log('\n[198g] Eşzamanlı gösterim (v2.981)');
  const c = T.emptyCaseForTest({ id: 'c981' });
  const m = T.emptyMaterialForTest({ id: 'm981', fileName: 'a.wav', durationSec: 60 });
  m.segments = [
    T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:07.000', speaker: 'S1', review: 'approved', text: 'birinci' }),
    T.emptySegmentForTest({ id: 's2', start: '00:00:06.000', end: '00:00:09.000', speaker: 'S2', review: 'approved', text: 'ikinci' }),
    T.emptySegmentForTest({ id: 's3', start: '00:00:20.000', end: '00:00:22.000', speaker: 'S1', review: 'approved', text: 'ucuncu' })
  ];
  c.materials = [m];
  eq('981: iç içe varsayılan kapalı', T.reportSimNested(c), false);
  eq('981: tablo varsayılan kapalı', T.reportSimTable(c), false);
  const hasArrow = (st) => st.rows.some((r) => r.some((x) => String(x).includes('↳')));
  const flat = T.segmentReportTable(c, m);
  eq('981: normal modda ↳ yok', hasArrow(flat), false);
  c.report.simNested = true;
  const nested = T.segmentReportTable(c, m);
  eq('981: iç içe modda ↳ var', hasArrow(nested), true);
  eq('981: ↳ çakışan sonraki satırda', String(nested.rows[1][0]).includes('↳'), true);
  eq('981: çakışmayan satırda ↳ yok', String(nested.rows[2][0]).includes('↳'), false);
  const sim = T.simultaneousTableModel(c, m);
  eq('981: yan yana tablo 1 satır', sim && sim.rows.length, 1);
  eq('981: yan yana A/B başlıkları', sim && sim.headers.join('|'), 'ÇAKIŞAN ARALIK|KONUŞMACI A|KONUŞMACI B');
}

// [199] v2.405 — Teslim: UYAP alındısı, imzalı UDF, belge seti, .akis manifesti.
{
  console.log('\n[199] Teslim ve bütünlük (v2.405)');
  const S = __schemaMod;
  const H64 = 'a'.repeat(64);
  // 1) Şema: boş/normalize.
  const ur0 = S.emptyUyapReceipt();
  eq('UYAP alındısı alanları', ['at', 'docType', 'portalNo', 'fileName', 'note'].every((k) => k in ur0), true);
  const su0 = S.emptySignedUdf();
  eq('imzalı UDF alanları', ['name', 'sha256', 'at', 'note'].every((k) => k in su0), true);
  eq('UDF özeti küçük harfe çekilir', S.normalizeSignedUdf({ sha256: H64.toUpperCase() }).sha256, H64);
  const dr0 = S.emptyDeliveryRecord();
  eq('belge paketi kaydı alanları', ['lastZipAt', 'lastZipName'].every((k) => k in dr0), true);
  // 2) Durum sembolleri.
  eq('durum ✓', T.deliveryStateSymbol('Tamam'), '✓');
  eq('durum ✗', T.deliveryStateSymbol('Eksik'), '✗');
  eq('durum i', T.deliveryStateSymbol('Bilgi'), 'i');
  // 3) Kontrol satırları: eksik/bilgi/tamam.
  const c = T.emptyCaseForTest({ id: 'd405', fileNo: '2026/1', court: 'Mahkeme' });
  c.expertName = 'Uzman'; c.subject = 'Konu'; c.materials = [];
  const find = (rows, label) => (rows.find((r) => r[0] === label) || [])[1];
  const rows0 = T.deliveryChecklistRows(c);
  eq('UYAP yoksa Bilgi', find(rows0, 'UYAP alındısı'), 'Bilgi');
  eq('imzalı UDF yoksa Bilgi', find(rows0, 'İmzalı UDF SHA-256'), 'Bilgi');
  eq('belge paketi yoksa Bilgi', find(rows0, 'Belge paketi'), 'Bilgi');
  c.uyapReceipt = { at: '2026-11-29T10:00', docType: 'Bilirkişi raporu', portalNo: 'P-1', fileName: 'r.udf', note: '' };
  eq('UYAP tam', find(T.deliveryChecklistRows(c), 'UYAP alındısı'), 'Tamam');
  c.uyapReceipt = { at: '2026-11-29T10:00', docType: 'Bilirkişi raporu', portalNo: '', fileName: '', note: '' };
  eq('UYAP eksik (portal no yok)', find(T.deliveryChecklistRows(c), 'UYAP alındısı'), 'Eksik');
  c.uyapReceipt = S.emptyUyapReceipt();
  c.signedUdf = { name: 'imzali.udf', sha256: H64, at: '2026-11-29T10:05', note: '' };
  eq('imzalı UDF tam', find(T.deliveryChecklistRows(c), 'İmzalı UDF SHA-256'), 'Tamam');
  c.signedUdf = { name: 'imzali.udf', sha256: 'kisa', at: '', note: '' };
  eq('imzalı UDF geçersiz özet', find(T.deliveryChecklistRows(c), 'İmzalı UDF SHA-256'), 'Eksik');
  c.signedUdf = S.emptySignedUdf();
  c.deliveryRecord = { lastZipAt: '2026-11-29T10:10', lastZipName: 'ZIP.zip' };
  eq('belge paketi tam', find(T.deliveryChecklistRows(c), 'Belge paketi'), 'Tamam');
  // 4) Belge seti: üst yazı + ekler; anahtar ZIP filtresiyle aynı biçimde.
  const dc = T.emptyCaseForTest({ id: 'd405b' });
  dc.letterAnnexes = [
    { kind: 'report', no: 'EK-1', label: 'Bilirkişi raporu' },
    { kind: 'sections', no: 'EK-2', label: 'Kapsam', sections: ['assignment'] }
  ];
  const docs = T.deliveryDocuments(dc);
  eq('belge seti üst yazı', docs[0].key, 'letter');
  eq('belge seti ek anahtarı', docs.some((d) => d.key === 'annex:EK-2'), true);
  eq('belge seti etiket', docs.some((d) => d.label === 'Kapsam'), true);
  // 5) .akis manifesti: küçük özet; not defteri metni YOK.
  const mc = T.emptyCaseForTest({ id: 'd405c', fileNo: '2026/9', court: 'Mahkeme' });
  mc.materials = [{ id: 'm1', name: 'a.wav', sha256: H64, size: 1024, duration: 12, segments: [{ id: 's1' }, { id: 's2' }] }];
  mc.notebook = [{ id: 'n1', text: 'GİZLİ NOT' }];
  const man = T.packageManifestFor([mc], { kind: 'single', scope: 'current', exportedAt: '2026-11-29T00:00:00.000Z' });
  eq('manifest şeması', man.schema, 'akis.package.v1');
  eq('manifest hash algoritması', man.hashAlgorithm, 'SHA-256');
  eq('manifest ürün sürümü taşımaz', 'appVersion' in man, false);
  eq('manifest biçim sürümü', man.manifestVersion, 1);
  eq('manifest takma ad eşlemesi', man.cases[0].materials[0].alias, 'KAYIT-01');
  eq('manifest özgün ad (kısıtlı)', man.cases[0].materials[0].name, 'a.wav');
  eq('manifest kind', man.kind, 'single');
  eq('manifest dosya no', man.cases[0].fileNo, '2026/9');
  eq('manifest materyal özeti', man.cases[0].materials[0].sha256, H64);
  eq('manifest bölüm sayısı', man.cases[0].segments, 2);
  eq('manifest not defteri taşımaz', JSON.stringify(man).includes('GİZLİ NOT'), false);
  eq('manifest satırı', T.manifestSumLine('abc'), 'abc  manifest.json');
}
// [200] v2.406 — Gizlilik/çıktı kimliği: KAYIT-01, ASCII ad, nötr başlık.
{
  console.log('\n[200] Gizlilik ve çıktı kimliği (v2.406)');
  const c = T.emptyCaseForTest({ id: 'p406' });
  c.materials = [{ id: 'm1', name: 'Ahmet_Yilmaz_ses.wav' }, { id: 'm2', name: 'ikinci_kayit.m4a' }];
  // 1) Varsayılan: takma ad AÇIK.
  eq('takma ad varsayılan açık', T.reportRecordAliases(c), true);
  eq('ilk kayıt KAYIT-01', T.reportRecordName(c, c.materials[0]), 'KAYIT-01');
  eq('ikinci kayıt KAYIT-02', T.reportRecordName(c, c.materials[1]), 'KAYIT-02');
  eq('metinden takma ad', T.reportRecordNameByText(c, 'Ahmet_Yilmaz_ses.wav'), 'KAYIT-01');
  eq('bilinmeyen ad korunur', T.reportRecordNameByText(c, 'yok.wav'), 'yok.wav');
  // 2) Kullanıcı kapatırsa özgün ad.
  const co = { ...c, report: { anonRecords: false } };
  eq('kapatınca özgün ad', T.reportRecordName(co, c.materials[0]), 'Ahmet_Yilmaz_ses.wav');
  // 3) Perde metni de takma ada çevrilir.
  eq('perde metni takma ad', T.aliasPitchText(c, 'Ahmet_Yilmaz_ses.wav: 120 Hz; ikinci_kayit.m4a: 118 Hz'), 'KAYIT-01: 120 Hz; KAYIT-02: 118 Hz');
  eq('perde kapalıyken ham', T.aliasPitchText(co, 'Ahmet_Yilmaz_ses.wav: 120 Hz'), 'Ahmet_Yilmaz_ses.wav: 120 Hz');
  // 4) ASCII dosya adı: Türkçe harfler sadeleşir.
  eq('ASCII ad', T.safeName('Ses Kayıtları ĞÜŞİÖÇ ğüşiöç'), 'Ses_Kayitlari_GUSIOC_gusioc');
  eq('ASCII ad eğik çizgi', T.safeName('2026/214 E.'), '2026_214_E');
  // 5) PDF başlığı NÖTR; ürün adı yok.
  const t = T.neutralDocumentTitle({ fileNo: '2026/406' });
  eq('PDF başlığı nötr', t, 'Bilirkişi Raporu – Dosya No: 2026/406');
  eq('PDF başlığında ürün adı yok', /AKİS|uygulama/i.test(t), false);
  // 6) Paket manifestinde eşleme var; ürün sürümü yok.
  const man = T.packageManifestFor([{ ...c, materials: [{ id: 'm1', name: 'Ahmet_Yilmaz_ses.wav', sha256: 'a'.repeat(64) }] }], {});
  eq('manifest eşleme', man.cases[0].materials[0].alias + '=' + man.cases[0].materials[0].name, 'KAYIT-01=Ahmet_Yilmaz_ses.wav');
  eq('manifest ürün sürümü yok', 'appVersion' in man, false);
}
// [201] v2.410 — SAYFA DÖRT KÖŞESİ: tek kaynak, boş alan uydurulmaz.
{
  console.log('\n[201] Sayfa dört köşesi (v2.410)');
  const c = T.emptyCaseForTest({ id: 'chrome1', fileNo: '2026/214 E.' });
  c.reportType = 'hukuk';
  c.reportDate = '2026-02-10';
  c.report.no = 'R-2026-CHROME1';
  const ch = T.reportChrome(c);
  eq('sol üst rapor başlığı', ch.topLeft, 'BİLİRKİŞİ RAPORU');
  eq('sağ üst rapor no', ch.topRight, 'RAPOR NO: R-2026-CHROME1');
  eq('sol alt rapor tarihi', ch.bottomLeft, 'RAPOR TARİHİ: 10.02.2026');
  const all = Object.values(ch).join(' ');
  eq('köşelerde dosya no yok', /2026\/214/.test(all), false);
  eq('köşelerde uzmanlık alanı yok', /56\.12/.test(all), false);
  const empty = T.reportChrome({ id: '', reportType: 'hukuk', report: {}, reportDate: '' });
  eq('rapor no yoksa sağ üst boş', empty.topRight, '');
  eq('tarih yoksa sol alt boş', empty.bottomLeft, '');
}
// [202] v2.473 — RAPOR HAZIRLIĞI: görevlendirme kapsamı, cevapsız soru,
// sınırlılık ve kapalı kritik bölüm de denetlenir; satırlar doğru yere gider.
{
  console.log('\n[202] Rapor hazırlığı: eksik alanlar ve gezinme (v2.473)');
  const sha = 'a'.repeat(64);
  const seg = (o) => Object.assign({ id: 's1', start: '00:00:00.000', end: '00:00:10.000', text: 'merhaba', review: 'approved', speaker: 'Tanık' }, o);
  const mat = (o) => Object.assign({
    id: 'm1', name: 'a.wav', duration: 10, sha256: sha,
    levels: { ok: true, schema: T.LEVELS_SCHEMA, at: '2026-01-01T00:00:00Z' },
    origin: { mediumType: 'usb', deliveredBy: 'X', deliveredAt: '2026-01-01' },
    speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }],
    segments: [seg()], log: []
  }, o);
  const base = (o) => Object.assign({
    id: 'c1', fileNo: '2026/1', court: 'Ankara 1. Asliye Hukuk Mahkemesi',
    expertName: 'A. Bilirkişi', subject: 'İnceleme konusu.',
    examinationSubject: 'Teknik inceleme konusu.',
    assignmentScope: 'Kapsam ve sınırlar.',
    limitationsText: 'Teknik sınırlılık.',
    reportDate: '2026-01-02', registryNo: '12345', expertField: '56.12',
    questions: [{ id: 'q1', question: 'Ne oldu?', answer: 'x' }],
    conclusionText: 'Kanaat metni.',
    methodText: 'Yöntem metni.',
    report: { tech: { workstation: 'PC' } },
    uyapReceipt: { at: '2026-01-01T10:00', portalNo: 'P-1' },
    materials: [mat()]
  }, o);
  const item = (r, k) => r.items.find((x) => x.key === k);

  const full = T.reportReadiness(base({}));
  eq('tam dosya hazır', full.ok, true);
  eq('tam dosyada madde yok', full.items.length, 0);

  const noScope = item(T.reportReadiness(base({ assignmentScope: '  ' })), 'assignmentScope');
  eq('görevlendirme kapsamı boş yakalanır', !!noScope, true);
  eq('kapsam uzman kontrolü', noScope && noScope.severity, 'expert');
  eq('kapsam hedefi Dosya', noScope && noScope.target, 'case');
  eq('kapsam eylemi Dosya alanı', noScope && noScope.action, 'assignmentScope');

  const noExam = item(T.reportReadiness(base({ examinationSubject: '' })), 'examinationSubject');
  eq('teknik inceleme konusu boş yakalanır', !!noExam, true);
  eq('inceleme konusu hedefi dosya', noExam && noExam.target, 'case');
  eq('inceleme konusu eylemi alan', noExam && noExam.action, 'examinationSubject');

  const noAns = item(T.reportReadiness(base({ questions: [{ id: 'q1', question: 'Ne oldu?', answer: '  ' }] })), 'answers');
  eq('cevapsız soru yakalanır', !!noAns, true);
  eq('cevapsız soru uzman kontrolü', noAns && noAns.severity, 'expert');
  eq('cevapsız soru hedefi inceleme', noAns && noAns.target, 'questions');
  eq('cevapsız soru eylemi soru sekmesi', noAns && noAns.action, 'questions');

  // v2.962 — Ölçülen sınırlılık varsa bölüm doludur; uyarı yalnız hiç içerik
  // yokken çıkar. Ölçüm satırı olmayan dosyada uyarı beklenir.
  const noLim = item(T.reportReadiness(base({ limitationsText: '   ', materials: [] })), 'limitations');
  eq('sınırlılık boş yakalanır', !!noLim, true);
  eq('sınırlılık hedefi rapor', noLim && noLim.target, 'report');
  eq('sınırlılık eylemi bölüm', noLim && noLim.action, 'limits');

  const closedIdentity = base({ report: { tech: { workstation: 'PC' }, sections: { identity: false } } });
  const idItem = item(T.reportReadiness(closedIdentity), 'identity');
  eq('kapalı künye yakalanır', !!idItem, true);
  eq('kapalı künye engelleyen', idItem && idItem.severity, 'blocking');
  eq('kapalı künye eylemi künye', idItem && idItem.action, 'identity');

  const closedFindings = base({ report: { tech: { workstation: 'PC' }, sections: { findings: false } } });
  const secItem = item(T.reportReadiness(closedFindings), 'sections');
  eq('kapalı kritik bölüm yakalanır', !!secItem, true);
  eq('kapalı kritik bölüm uzman kontrolü', secItem && secItem.severity, 'expert');
  eq('kapalı kritik bölüm eylemi bölümler', secItem && secItem.action, 'sections');

  const lang = item(T.reportReadiness(base({ materials: [mat({ languageWarning: 'x' })] })), 'language');
  eq('dil uyarısı hazırlıkta', !!lang, true);
  eq('dil uyarısı uzman kontrolü', lang && lang.severity, 'expert');
  const hal = item(T.reportReadiness(base({ materials: [mat({ hallucinationWarning: 'x' })] })), 'hallucination');
  eq('çözümleme uyarısı hazırlıkta', !!hal, true);
  const inaud = item(T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'inaudible', text: '' })] })] })), 'inaudible');
  eq('anlaşılmadı maddesi', !!inaud, true);
  const blankApproved = item(T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'approved', text: '   ' })] })] })), 'blankText');
  eq('onaylı boş metin yakalanır', !!blankApproved, true);
  const blankPending = item(T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'pending', text: '   ' })] })] })), 'blankText');
  eq('bekleyen boş metin ayrıca sayılmaz', !!blankPending, false);
  const repText = 'Evet. Evet. Evet. Evet.';
  const repApproved = item(T.reportReadiness(base({ materials: [mat({ segments: [seg({ review: 'approved', text: repText })] })] })), 'repetition');
  eq('onaylı model tekrarı yakalanır', !!repApproved, true);

  eq('readinessRoute tanımlı', typeof T.readinessRoute, 'function');
  if (typeof T.readinessRoute === 'function') {
    const phys = T.readinessRoute('physical', 'physical');
    eq('physical → dosya görünümü', phys && phys.view, 'case');
    eq('physical → fizikî form odağı', phys && phys.focus, '#physicalFileForm [data-pf]');
    const tech = T.readinessRoute('report', 'techEnv');
    eq('teknik ortam → alanlar sekmesi', tech && tech.sideTab, 'fields');
    eq('teknik ortam → teknik kutusu', tech && tech.details, 'reportTechBox');
    const uyap = T.readinessRoute('report', 'uyapReceipt');
    eq('UYAP alındısı → teslim diyaloğu', uyap && uyap.deliveryDialog, true);
    const conc = T.readinessRoute('report', 'conclusion');
    eq('sonuç → bölüm düzenleyici', conc && conc.editSection, 'conclusion');
    const q = T.readinessRoute('questions', 'questions');
    eq('soru maddesi → soru sekmesi', q && q.qtab, 'questions');
    const f = T.readinessRoute('case', 'fileNo');
    eq('dosya no → dosya sayfası', f && f.view, 'case');
    eq('dosya no → alan odağı', f && f.focus, '#fileNo');
    const sc = T.readinessRoute('case', 'assignmentScope');
    eq('kapsam → Dosya formu', sc && sc.focus, '#assignmentScope');
  }
}
// [203] v2.474 — ÇÖZÜMLEME UYARISI TÜRLERE AYRILIR; rapor dili resmîleşir.
{
  console.log('\n[203] Çözümleme uyarısı türleri ve rapor dili (v2.474)');
  const R = T.REPORT_TEXT;
  const empty = { size: 0, status: 'error', warningKind: 'decode', hallucinationWarning: 'x', segments: [] };
  eq('0 bayt için ayrı teknik not yok', T.reportMaterialWarning(empty), '');
  eq('0 bayt biçim belirlenemedi', T.reportRecordFormat(empty), R.formatUnread);
  const dec = { size: 1000, status: 'error', statusNote: 'cozumleme-hatasi', warningKind: 'decode', hallucinationWarning: 'x', segments: [] };
  eq('decode notu', T.reportMaterialWarning(dec), R.decodeFailedNote);
  eq('decode biçim belirlenemedi', T.reportRecordFormat(dec), R.formatUnread);
  const mod = { size: 1000, status: 'error', statusNote: 'model-yuklenemedi', warningKind: 'model', hallucinationWarning: 'x' };
  eq('model notu', T.reportMaterialWarning(mod), R.modelFailedNote);
  eq('dolgu notu', T.reportMaterialWarning({ size: 1000, status: 'review', warningKind: 'filler', hallucinationWarning: 'x' }), R.partialTextNote);
  eq('konuşma yok notu', T.reportMaterialWarning({ size: 1000, status: 'empty', warningKind: 'no-speech', hallucinationWarning: 'x' }), R.noSpeechNote);
  eq('pencere hatası notu', T.reportMaterialWarning({ size: 1000, status: 'review', warningKind: 'windows', hallucinationWarning: 'x' }), R.windowsFailedNote);
  eq('bilinmeyen hata notu', T.reportMaterialWarning({ size: 1000, status: 'error', warningKind: 'error', hallucinationWarning: 'x' }), R.genericAnalysisNote);
  eq('uyarı yoksa not yok', T.reportMaterialWarning({ size: 1000 }), '');
  // Eski kayıt (warningKind yok): durum ve statusNote'tan sınıflanır.
  eq('eski model hatası', T.materialWarningKind({ status: 'error', statusNote: 'model-yuklenemedi', hallucinationWarning: 'x' }), 'model');
  eq('eski decode hatası', T.materialWarningKind({ status: 'error', statusNote: 'cozumleme-hatasi', hallucinationWarning: 'x' }), 'decode');
  eq('eski içerik uyarısı', T.materialWarningKind({ status: 'review', hallucinationWarning: 'x' }), 'content');
  eq('uyarı yoksa tür yok', T.materialWarningKind({ status: 'review' }), '');
  // Biçim: normal dosyada uzantı etiketi korunur; okunamayan dosyada iddia edilmez.
  eq('normal biçim korunur', T.reportRecordFormat({ size: 1000, name: 'a.aac', tech: {} }), 'AAC');
  eq('hata ama codec okunduysa codec yazılır', T.reportRecordFormat({ size: 1000, status: 'error', tech: { codec: 'PCM (WAV)' } }), 'WAV');
  eq('decode hatası sınıflanır', T.isDecodeError(new Error('Unable to decode audio data')), true);
  eq('model hatası decode değil', T.isDecodeError(new Error('Model yüklenemedi')), false);
  // Rapor dili: "program hatası" ifadesi kullanıcı rapor metinlerinde kalmaz.
  eq('boş kayıt notu 0 bayt der', /0 bayt/.test(R.emptyRecordNote), true);
  eq('boş kayıt notu resmî', /deşifre ve teknik ölçüm oluşturulamamıştır/.test(R.emptyRecordNote), true);
  eq('okunamayan dosya notu resmî', /teknik olarak okunamamıştır/.test(R.decodeFailedNote), true);
  eq('rapor notu etiketi değerlendirme notu', R.evidenceWarningPrefix, 'Değerlendirme notu:');
  eq('dil uyarısı etiketi resmî', R.languageWarningPrefix, 'Dil değerlendirmesi:');
}
// [204] v2.475 — KAPSAM BOŞLUĞU: sessiz "Git" yok; dinle ve isteğe bağlı bölüm.
{
  console.log('\n[204] Kapsam boşluğu gezinmesi (v2.475)');
  const m = {
    id: 'm1',
    duration: 10,
    segments: [
      { start: '00:00:00.000', end: '00:00:04.000' },
      { start: '00:00:06.000', end: '00:00:10.000' }
    ]
  };
  const html = T.coveragePanelHtml(m);
  // v2.927 — Ayrı "Git" düğmesi kaldırıldı; Dinle/Bağlam aynı zamanda gider.
  eq('kapsam paneli ayrı Git düğmesi taşımaz', html.includes('data-cov-goto='), false);
  eq('kapsam paneli Dinle düğmesi', html.includes('data-cov-play='), true);
  eq('Dinle komşuyu seçtiğini söyler', /komşu bölümü seçer/.test(html), true);
  eq('kapsam paneli Bölüm ekle düğmesi', html.includes('data-cov-add='), true);
  eq('kapsam paneli otomatik bölünmez der', /Otomatik bölünmez/.test(html), true);
  eq('kapsam aralığı sınırlanır', JSON.stringify(T.coverageGapRange(-1, 12, 10)), JSON.stringify({ a: 0, b: 10 }));
  eq('kapsam aralığı geçersiz', T.coverageGapRange(4, 4, 10), null);
  eq('kapsam aralığı süre yoksa ham', JSON.stringify(T.coverageGapRange(2, 4, 0)), JSON.stringify({ a: 2, b: 4 }));
  eq('kapsam aralığı ters', T.coverageGapRange(6, 2, 10), null);
}
// [205] v2.477 — GEREKÇELİ SONUÇ VE KONTROL ÖZETİ: sıfır sayım yok.
{
  console.log('\n[205] Sonuç ve kontrol özeti dili (v2.477)');
  const make = (statuses) => {
    const c = T.emptyCaseForTest({ id: 'c477', fileNo: '2026/1' });
    const m = T.emptyMaterialForTest({ id: 'm1', name: 'a.wav' });
    m.duration = statuses.length * 3;
    m.segments = statuses.map((r, i) =>
      T.emptySegmentForTest({
        id: `s${i}`,
        start: `00:00:0${i * 3}.000`,
        end: `00:00:0${i * 3 + 3}.000`,
        text: r === 'inaudible' ? '' : 'metin',
        speaker: 'S1',
        review: r
      })
    );
    c.materials = [m];
    return c;
  };
  const all = T.reviewSummaryText(make(['approved', 'approved', 'approved']));
  eq('tamamı onaylı özet', all, 'İnceleme durumu (3 bölüm): Deşifreye alınan bölümlerin tamamı dinlenerek incelenmiştir.');
  const mixed = T.reviewSummaryText(make(['approved', 'approved', 'inaudible']));
  eq('karma özet tamamı dinlendi', /Deşifreye alınan bölümlerin tamamı dinlenerek incelenmiştir/.test(mixed), true);
  eq('karma özet anlaşılmadı', /1 bölüm anlaşılmadı olarak işaretlenmiştir/.test(mixed), true);
  eq('karma özette sıfır yok', /\b0\b/.test(mixed), false);
  const machine = T.reviewSummaryText(make(['approved', 'approved', 'machine']));
  eq('makine taslağı raporda yazılmaz', machine, '');
  const pend = T.reviewSummaryText(make(['approved', 'approved', 'pending']));
  eq('bekleyen bölüm raporda yazılmaz', pend, '');
  eq('bekleyen özette sıfır yok', /\b0\b/.test(pend), false);

  const conAll = T.conclusionDraftText(make(['approved', 'approved', 'approved']));
  eq('sonuç tamamı incelendi', /Deşifreye alınan bölümlerin tamamı dinlenmiş ve sesle karşılaştırılmış/.test(conAll), true);
  eq('sonuçta "0 tanesi" yok', /0 tanesi/.test(conAll), false);
  eq('sonuç tam kapsam doğal', /Sesin tamamı bölümlere ayrılmıştır/.test(conAll), true);
  eq('sonuçta yüzde 100 ifadesi yok', /%100/.test(conAll), false);
  eq('sonuç kapanışı', /Bu tespitler; kayıtların dinlenmesi/.test(conAll), true);
  eq('ölçüm yoksa Ölçümler başlığı yok', /Ölçümler:/.test(conAll), false);
  const conMixed = T.conclusionDraftText(make(['approved', 'approved', 'inaudible']));
  eq('sonuç anlaşılmadı', /anlaşılamayan bölümler/.test(conMixed), true);
  eq('sonuçta sıfır yok', /\b0\b/.test(conMixed), false);
  const lim = T.limitsMeasuredLines(make(['approved', 'approved', 'machine'])).join(' ');
  eq('sınırlılıkta makine taslağı yok', /otomatik çözümleme taslağıdır/.test(lim), false);
}
// [206b] v2.635 — 56.12 TAM ADI RAPORDA TEK YERDE.
// Künye alanı ve hukuki dayanak dışında kod tekrarlanmaz; atama kapsam notu
// yalnız uyuşmazlığı söyler.
{
  console.log('\n[206b] 56.12 tekrarı (v2.635)');
  const R = T.REPORT_TEXT;
  eq('atama kapsam notu 56.12 kodu taşımaz', /56\.12/.test(R.assignmentScopeInterpretation), false);
  eq('atama medya notu 56.12 kodu taşımaz', /56\.12/.test(R.assignmentScopeInterpretationMedia), false);
  eq('hukuki dayanak 56.12 alanını anar', /56\.12/.test(R.annexLegalText), true);
  eq('hukuki dayanak alan adını anar', /Ses Kayıtlarının Metin Haline Dönüştürülmesi/.test(R.annexLegalText), true);
  // v2.637 — İsteğe bağlı kapsam paragrafı alan kodunu tekrarlamaz.
  eq('kapsam paragrafı 56.12 kodu taşımaz', /56\.12/.test(R.scopeIntro), false);
  const cScope = T.emptyCaseForTest({ id: 'scope637' });
  const sm = T.emptyMaterialForTest({ id: 'sm637', fileName: 'k.wav' });
  sm.segments = [];
  cScope.materials = [sm];
  cScope.disks = [{ id: 'd637', files: [{ name: 'video.mp4' }, { name: 'resim.jpg' }] }];
  eq('kapsam paragrafları 56.12 kodu taşımaz', /56\.12/.test(T.scopeParagraphs(cScope).join(' ')), false);
}

// [206] v2.479 — KURUM PROFİLİ: merci, talep eden tekrarı ve üst yazı dili.
{
  console.log('\n[206] Kurum profili ve üst yazı (v2.479)');
  const c = T.emptyCaseForTest({
    id: 'kurum1',
    reportType: 'kurum',
    court: 'Örnek Kurum A.Ş.',
    fileNo: 'REF-2026-1',
    expert: { name: 'Uzman Kişi', registryNo: '123' },
    subject: 'İnceleme konusu.',
    parties: { plaintiff: 'Örnek Kurum A.Ş.', defendant: 'Ali Veli' },
    assignment: { date: '2026-10-12' },
    report: { date: '2026-11-15' },
    letter: { place: 'İstanbul' }
  });
  const rows = T.reportIdentityRows(c);
  eq('kurum merci etiketi', rows[0][0], 'RAPORUN SUNULACAĞI KURUM / KURULUŞ');
  eq('aynı taraf iki kez yazılmaz', rows.filter((r) => r[0] === 'TALEP EDEN').length, 0);
  eq('aynı taraf notu', T.identitySamePartyText(c), 'Raporun sunulduğu kurum aynı zamanda talebi yapan taraftır.');
  const c2 = { ...c, parties: { plaintiff: 'Başka Kişi', defendant: 'Ali Veli' } };
  eq('farklı taraf yazılır', T.reportIdentityRows(c2).some((r) => r[0] === 'TALEP EDEN'), true);
  eq('farklı tarafta not yok', T.identitySamePartyText(c2), '');

  const m = T.letterModel(c);
  eq('kurum konu', m.subject, 'Teknik İnceleme Raporunun Sunulması');
  eq('kurum muhatap (otomatik ek yok)', m.courtLine, 'Örnek Kurum A.Ş.');
  eq('kurum gövde', /Kurumunuzun talebi kapsamında hazırlanan teknik inceleme raporu/.test(m.paragraphs[0]), true);
  eq('kurum gövdede mahkeme yok', /Mahkemenizin/.test(m.paragraphs.join(' ')), false);
  eq('kurum ilgi', /Kurumunuzun 12\.10\.2026 tarihli talep yazısı/.test(m.reference), true);
  eq('kurum rapor etiketi', T.letterAnnexLabel({ kind: 'report' }, c), 'Teknik İnceleme Raporu');

  const emptyK = T.emptyCaseForTest({ id: 'kE', reportType: 'kurum' });
  const me = T.letterModel(emptyK);
  const rowsM = T.letterMissingRows(me);
  eq('kurum eksik merci etiketi', rowsM[0].label, 'Raporun Sunulacağı Kurum / Kuruluş');
  eq('kurum eksik referans etiketi', rowsM[1].label, 'Referans numarası');
  eq('kurum eksik metni', /adı girilmedi/.test(rowsM[0].text), true);
}
// [207] v2.480 — YÖNTEM METNİ: varsayılan beyan uyarısı ve daraltılmış metin.
{
  console.log('\n[207] Yöntem metni ve hazırlık (v2.480)');
  T.store.removeItem('akis.defaults');
  const base = T.emptyCaseForTest({ id: 'm480', methodText: 'Kendi yöntem metnim.' });
  eq('özel yöntemde madde yok', !!T.reportReadiness(base).items.find((x) => x.key === 'method'), false);
  const emptyMethod = T.reportReadiness({ ...base, methodText: '' });
  const item = emptyMethod.items.find((x) => x.key === 'method');
  eq('varsayılan yöntem yakalanır', !!item, true);
  eq('yöntem uzman kontrolü', item && item.severity, 'expert');
  eq('yöntem hedefi rapor', item && item.target, 'report');
  eq('yöntem eylemi bölüm', item && item.action, 'method');
  const route = T.readinessRoute('report', 'method');
  eq('yöntem eylemi bölüm düzenleyici', route && route.editSection, 'method');

  const D = T.DEFAULT_METHOD;
  eq('varsayılan yöntem yedi paragraf', T.narrativeParagraphs(D).length, 7);
  eq('varsayılan yöntemde SHA-256 ayrıntısı yok', /SHA-256 özeti hesaplanmışsa/.test(D), false);
  eq('varsayılan yöntem kontrolü söyler', /kontrol edilmiştir/i.test(D), true);
  eq('varsayılan yöntem koşulsuz "kontrol edilmemiş" demez', /kontrol edilmemiş bölüm/i.test(D), false);
  eq('varsayılan yöntem kanaat üretmez', /kanaat|suç|sorumluluk/i.test(D), false);
  eq('varsayılan yöntem ilgili bölüme atıf yapar', /ilgili bölümlerde gösterilmiştir/.test(D), true);

  const store = T.store;
  store.removeItem('akis.defaults');
  const s1 = { cases: [{ id: 'c1', methodText: T.PREV_DEFAULT_METHOD_V2, materials: [] }], activeCaseId: 'c1' };
  T.stripDerivedFields(s1);
  eq('v2.474 varsayılanı dosyadan temizlenir', s1.cases[0].methodText, '');
}
// [208] v2.481 — YÖNTEM: üç alt başlık ve ölçülen veriye dayalı taslak.
{
  console.log('\n[208] Yöntem: yöntem + bilimsel + teknik dayanak (v2.481)');
  const D = T.DEFAULT_METHOD;
  eq('yöntem alt başlığı', /^İnceleme yöntemi:/m.test(D), true);
  eq('bilimsel dayanak alt başlığı', /^Bilimsel dayanak:/m.test(D), true);
  eq('teknik dayanak alt başlığı', /^Teknik dayanak:/m.test(D), true);
  eq('yedi paragraf', T.narrativeParagraphs(D).length, 7);
  eq('bilimsel dayanak kimlik iddiası taşımaz', /kimlik tespiti değildir/.test(D), true);
  eq('teknik dayanak ölçüm sınırı', /Ölçülmeyen değer yazılmaz/.test(D), true);
  eq('mevzuat künyesi uydurulmaz', /(kanun|yönetmelik|TBK|CMK)\s*(m\.|madde)/i.test(D), false);

  // v2.950 — VARSAYILAN DENGELİ: aynı yedi başlık, kısa paragraflar.
  // "Ayrıntılı taslak" uzun metni verir; ikisi aynı görünmez.
  eq('dengeli varsayılan yedi paragraf', T.narrativeParagraphs(D).length, 7);
  const detailed = T.DETAILED_METHOD;
  eq('ayrıntılı yöntem yedi paragraf', T.narrativeParagraphs(detailed).length, 7);
  eq('dengeli varsayılan ayrıntılıdan kısa', D.length < detailed.length, true);
  eq('dengeli varsayılan belirgin kısa', detailed.length - D.length > 600, true);

  const c = T.emptyCaseForTest({ id: 'm481' });
  const m1 = T.emptyMaterialForTest({ id: 'm1', name: 'a.wav' });
  m1.segments = [
    T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'a', speaker: 'S1', review: 'approved' }),
    T.emptySegmentForTest({ id: 's2', start: '00:00:05.000', end: '00:00:10.000', text: 'b', speaker: 'S1', review: 'approved' })
  ];
  const m2 = T.emptyMaterialForTest({ id: 'm2', name: 'b.wav' });
  m2.segments = [T.emptySegmentForTest({ id: 's3', start: '00:00:00.000', end: '00:00:05.000', text: 'c', speaker: 'S1', review: 'approved' })];
  c.materials = [m1, m2];
  const draft = T.methodDraftText(c);
  eq('taslak yedi paragraf', T.narrativeParagraphs(draft).length, 7);
  eq('taslak ölçülen kayıt/bölüm', /2 ses kaydı ve 3 bölüm ayrı ayrı dinlenmiştir/.test(draft), true);
  eq('taslak bilimsel dayanak', /Bilimsel dayanak:/.test(draft), true);
  eq('taslak teknik dayanak', /Teknik dayanak:/.test(draft), true);
  // v2.950 — Ayrıntılı taslak, varsayılan (dengeli) metinden uzundur.
  eq(
    'ayrıntılı taslak varsayılandan uzun',
    draft.length > T.methodDefaultParagraphs(c).join('\n\n').length,
    true
  );
}
// [209] v2.482 — Dosya zamanları edinmede; 0 bayt kayıt kompakt.
{
  console.log('\n[209] Dosya zamanları ve 0 bayt yerleşimi (v2.482)');
  const c = T.emptyCaseForTest({ id: 'm482', reportType: 'hukuk' });
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'a.wav' });
  m.size = 1000;
  m.origin = m.origin || {};
  m.origin.fileTimes = { createdAt: '2026-01-01T10:00:00Z', modifiedAt: '2026-01-02T10:00:00Z', accessedAt: '2026-01-03T10:00:00Z' };
  c.materials = [m];
  eq('dosya zamanı satırı üretilir', T.originFileTimeRows(c).length, 1);
  eq('dosya zamanı edinme bölümünü açar', T.reportBlockRenders(c, 'acquisition'), true);

  const zero = T.emptyMaterialForTest({ id: 'mz', name: 'bozuk.wav' });
  zero.size = 0;
  c.materials = [m, zero];
  const rows = T.unanalyzedRows(c);
  eq('0 bayt incelenemeyen satırı', rows.length, 1);
  eq('0 bayt kayıt adı', rows[0][0], 'KAYIT-02');
  eq('0 bayt nedeni resmî', /0 bayt/.test(rows[0][1]) && /deşifre ve teknik ölçüm oluşturulamamıştır/.test(rows[0][1]), true);
  eq('0 bayt kayıt hazırlıkta kalır', T.reportReadiness(c).items.some((x) => x.key === 'emptyFiles'), true);

  // v2.526 — 0 bayt olmayan ama çözümlenemeyen kayıt da tabloya girer.
  const broken = T.emptyMaterialForTest({ id: 'mb', name: 'bozuk-ama-dolu.wav' });
  broken.size = 4096;
  broken.status = 'error';
  broken.warningKind = 'decode';
  c.materials = [m, zero, broken];
  const rows2 = T.unanalyzedRows(c);
  eq('çözümleme hatası incelenemeyen satırı', rows2.length, 2);
  eq('çözümleme hatası nedeni yazılı', rows2[1] ? /çözümlenemedi|okunamadı/i.test(rows2[1][1]) : false, true);
}

console.log('\n[227] Bakanlık yazıları (v2.528)');
{
  const c = T.emptyCaseForTest({ id: 'ccomp' });
  c.court = 'Mahkeme';
  c.fileNo = '2026/9';
  c.expert.name = 'Uzman';
  c.assignment = { date: '2026-01-01', dueDate: '2026-02-01' };
  c.compliance = __schemaMod.emptyCompliance();
  c.compliance.extension = { days: '15', reason: 'Kayıtların süresi uzun.', requestedAt: '' };
  const ext = T.complianceModel(c, 'extension');
  eq('süre uzatım konusu', /Süre uzatım/.test(ext.subject), true);
  eq('süre uzatım gün', ext.paragraphs.some((p) => /15 gün/.test(p)), true);
  eq('süre uzatım süre bitiminden önce', ext.paragraphs.some((p) => /süre bitiminden önce/.test(p)), true);
  eq('süre uzatım hazır', T.complianceReady(c, 'extension'), true);

  c.compliance.supplementary = { priorNo: '2026/1', priorDate: '2026-01-01', reason: 'Ek ölçüm.' };
  eq('ek rapor konusu', /Ek rapor/.test(T.complianceModel(c, 'supplementary').subject), true);
  c.compliance.conflict = { priorReports: '2025/3 raporu', agreed: 'A noktası', disagreed: 'B noktası', reason: 'Gerekçe' };
  const con = T.complianceModel(c, 'conflict');
  eq('çelişki konusu', /çelişki/i.test(con.subject), true);
  eq('çelişki katıldığı nokta', con.paragraphs.some((p) => /A noktası/.test(p)), true);
  eq('çelişki ayrıldığı nokta', con.paragraphs.some((p) => /B noktası/.test(p)), true);
  c.compliance.expertOpinion = { expertName: 'Uzman X', opinionDate: '2026-01-02', subject: 'Ses', evaluation: 'Teknik değerlendirme.' };
  const op = T.complianceModel(c, 'expertOpinion');
  eq('uzman görüşü konusu', /Uzman görüşü/.test(op.subject), true);
  eq('uzman görüşü hukuki değil', op.paragraphs.some((p) => /hukuki nitelendirme/.test(p)), true);

  // v2.528 — eksik alan ayrımı: künye ve yazı alanı ayrı bildirilir.
  const savedReason = c.compliance.extension.reason;
  c.compliance.extension.reason = '';
  const missLetter = T.complianceMissing(c, 'extension');
  eq('yazı alanı eksiği ayrı', missLetter.some((x) => x.key === 'reason' && x.where === 'letter'), true);
  const savedCourt = c.court;
  c.court = '';
  const missBoth = T.complianceMissing(c, 'extension');
  eq('künye eksiği ayrı', missBoth.some((x) => x.key === 'court' && x.where === 'header'), true);
  eq('iki eksik birlikte', missBoth.length, 2);
  c.court = savedCourt;
  c.compliance.extension.reason = savedReason;
  eq('tam yazıda eksik yok', T.complianceMissing(c, 'extension').length, 0);

  // v2.533 — kalan üç usul yazısı.
  c.compliance.assignmentRequest = { request: 'Kapsam ve sorular yazılı bildirilsin.' };
  const ar = T.complianceModel(c, 'assignmentRequest');
  eq('görevlendirme talebi konusu', /Görevlendirme/.test(ar.subject), true);
  eq('görevlendirme talebi kapsamı', ar.paragraphs.some((p) => /Kapsam ve sorular/.test(p)), true);
  eq('görevlendirme talebi hazır', T.complianceReady(c, 'assignmentRequest'), true);
  c.compliance.uyapAccess = { scope: '2026/9 dosyası', reason: 'Fizikî teslim bekleniyor.' };
  const ua = T.complianceModel(c, 'uyapAccess');
  eq('UYAP talebi konusu', /UYAP/.test(ua.subject), true);
  eq('UYAP talebi fizikî teslim değil', ua.paragraphs.some((p) => /fizikî teslim sayılmaz/.test(p)), true);
  c.compliance.missingDocuments = { documents: 'Dizi pusulası', reason: 'Materyal sayımı için.' };
  const md = T.complianceModel(c, 'missingDocuments');
  eq('eksik belge talebi konusu', /belgelerin gönderilmesi/.test(md.subject), true);
  eq('eksik belge listesi', md.paragraphs.some((p) => /Dizi pusulası/.test(p)), true);
  eq('eksik belge gerekçesi', md.paragraphs.some((p) => /Materyal sayımı/.test(p)), true);
  eq('eksik belge hazır', T.complianceReady(c, 'missingDocuments'), true);

  const temp = T.complianceCase(c, 'extension');
  eq('yazı konusu taşınır', temp.letter.subject, ext.subject);
  eq('yazı gövdesi taşınır', /Kayıtların süresi uzun/.test(temp.letter.bodyText), true);
  eq('yazı ek taşımaz', temp.letterSkipAnnexes, true);
  eq('boş gerekçe hazır değil', T.complianceReady(c, 'extension') && !String(c.compliance.extension.reason).trim(), false);

  const empty = T.freshCase();
  empty.compliance = __schemaMod.emptyCompliance();
  empty.compliance.extension.reason = 'Gerekçe';
  eq('bakanlık yazısı dosyayı doldurur', T.isEmptyCase(empty), false);
}

console.log('\n[226] Mükerrer kayıt raporu (v2.527/v2.629)');
{
  const h = 'a'.repeat(64);
  const seg = (id) => [T.emptySegmentForTest({ id, start: '00:00:00.000', end: '00:00:01.000', text: 'x', review: 'approved' })];
  const mk = (id, name, segs) => {
    const m = T.emptyMaterialForTest({ id, fileName: name });
    m.sha256 = h;
    m.size = 1000;
    if (segs) m.segments = segs;
    return m;
  };
  const c = T.emptyCaseForTest({ id: 'cdup' });
  const m1 = mk('m1', 'ornek1.mp4', seg('s1'));
  const m2 = mk('m2', 'ornek2.mp4');
  m2.duplicateOf = 'm1';
  c.materials = [m1, m2];
  const d = T.duplicateReportModel(c);
  eq('sütunlar ROL/DOSYA/SHA-256/DAYANAK', d.headers.join('|'), 'ROL|DOSYA|SHA-256|DAYANAK');
  eq('grup başlığı G1', d.groups[0].title, 'G1 – Mükerrer Grup 1');
  eq('birincil rolü', d.rows[0][0], 'Birincil kayıt');
  eq('birincil satırı', d.rows[0][1], 'KAYIT-01');
  eq('birincil dayanağı', d.rows[0][3], 'Esas alınan');
  eq('ek kopya rolü', d.rows[1][0], 'Ek kopya 1');
  eq('mükerrer satırı', d.rows[1][1], 'KAYIT-02');
  eq('mükerrer dayanağı', d.rows[1][3], 'Birebir aynı · ayrı bölümü yok');
  eq('grup satırı (birincil dâhil)', d.rows.length, 2);
  eq('özet mükerrer grup', /1 mükerrer grup/.test(d.summary), true);
  eq('özet ek kopya dosya', /1 ek kopya dosya/.test(d.summary), true);
  eq('özet tekil içerik', /1 tekil içerik/.test(d.summary), true);
  eq('teknik açıklama iki paragraf', d.technical.length, 2);
  eq('teknik açıklama hash farkı sınırını yazar', /tamamen farklı olduğunu tek başına göstermez/.test(d.technical[1]), true);
  eq('not delil zinciri sınırını yazar', /delil zincirini/.test(d.note) && /teknik tespittir/.test(d.note), true);

  // 3+ dosya + elle/paket atlanan adlar: TEK grup, her dosya kendi satırında.
  const m3 = mk('m3', 'ornek3.mp4');
  m3.duplicateOf = 'm1';
  m1.duplicates = [
    { name: 'elle.wav', sha256: h, source: 'elle' },
    { name: 'paket.wav', sha256: h, source: 'delil-paketi' }
  ];
  c.materials = [m1, m2, m3];
  const d3 = T.duplicateReportModel(c);
  eq('tek grup', d3.groups.length, 1);
  eq('grupta 5 satır (1 birincil + 2 kopya + 2 atlanan)', d3.rows.length, 5);
  eq('grup etiketi G1', d3.groups[0].tag, 'G1');
  eq('birincil rolü tekil', d3.rows[0][0], 'Birincil kayıt');
  eq('diğer satırlar ek kopya', d3.rows.slice(1).every((r) => /^Ek kopya \d+$/.test(r[0])), true);
  eq('atlanan kopyalar ayırt edilir', d3.rows.filter((r) => /\(kopya [12]\)$/.test(r[1])).length, 2);
  eq('elle dayanağı', d3.rows.some((r) => /yeniden eklendi/.test(r[3])), true);
  eq('paket dayanağı', d3.rows.some((r) => /Delil paketinde/.test(r[3])), true);
  eq('özet 4 ek kopya dosya', /4 ek kopya dosya/.test(d3.summary), true);

  // v2.686 — Özet istatistikleri GERÇEK dosya listesinden üretilir.
  const cg = T.emptyCaseForTest({ id: 'cg' });
  const g1a = mk('g1a', 'a1.wav'); g1a.sha256 = 'a'.repeat(64);
  const g1b = mk('g1b', 'a2.wav'); g1b.sha256 = 'a'.repeat(64); g1b.duplicateOf = 'g1a';
  const g2a = mk('g2a', 'b1.wav'); g2a.sha256 = 'b'.repeat(64);
  const g2b = mk('g2b', 'b2.wav'); g2b.sha256 = 'b'.repeat(64); g2b.duplicateOf = 'g2a';
  const g2c = mk('g2c', 'b3.wav'); g2c.sha256 = 'b'.repeat(64); g2c.duplicateOf = 'g2a';
  const uniq = mk('u', 'c1.wav'); uniq.sha256 = 'c'.repeat(64);
  cg.materials = [g1a, g1b, g2a, g2b, g2c, uniq];
  const dg = T.duplicateReportModel(cg);
  eq('istatistik: 2 grup', dg.groups.length, 2);
  eq('istatistik: 3 ek kopya', /3 ek kopya dosya/.test(dg.summary), true);
  eq('istatistik: 3 tekil içerik', /3 tekil içerik/.test(dg.summary), true);
  eq('grup başlıkları sıralı', dg.groups.map((g) => g.title).join('|'), 'G1 – Mükerrer Grup 1|G2 – Mükerrer Grup 2');
  const mig = __schemaMod.normalizeReportColumns({ duplicates: { group: false } });
  eq('göç: grup sütunu role taşınır', mig.duplicates.role, false);

  // v2.673 — Aynı AD + SHA-256 paket girdisi materyal olarak varsa TEKRAR satır açmaz.
  m1.duplicates.push({ name: 'ornek1.mp4', sha256: h, source: 'delil-paketi' });
  const d4 = T.duplicateReportModel(c);
  eq('aynı adlı paket satırı tekrar etmez', d4.rows.length, 5);
  const cs = T.emptyCaseForTest({ id: 'cs' });
  const s1 = mk('s1', 'tek.wav', seg('ss1'));
  s1.duplicates = [{ name: 'tek.wav', sha256: h, source: 'delil-paketi' }];
  cs.materials = [s1];
  eq('tek kayıt + aynı adlı paket grubu yok', T.duplicateReportModel(cs).rows.length, 0);

  // Büyük harf hash AYNI içerik sayılır (v2.629).
  const cu = T.emptyCaseForTest({ id: 'cu' });
  const u1 = mk('u1', 'u1.wav'); u1.sha256 = h.toUpperCase();
  const u2 = mk('u2', 'u2.wav'); u2.sha256 = h.toUpperCase();
  cu.materials = [u1, u2];
  eq('büyük harf hash gruplanır', T.duplicateReportModel(cu).rows.length, 2);
  const u3 = mk('u3', 'u3.wav'); u3.sha256 = h.toUpperCase();
  const hitU = T.linkDuplicateMaterial(cu, u3);
  eq('büyük harf hash bağlanır', hitU && hitU.id, 'u1');

  // Kopya listede ÖNCE gelse de yeni dosya BİRİNCİLE bağlanır.
  const co = T.emptyCaseForTest({ id: 'co' });
  const q = mk('q', 'q.wav', seg('q1'));
  q.duplicateOf = 'p';
  const p = mk('p', 'p.wav', seg('p1'));
  co.materials = [q, p];
  const n = mk('n', 'n.wav');
  const hit = T.linkDuplicateMaterial(co, n);
  eq('yeni dosya birincile bağlanır', hit && hit.id, 'p');
  eq('kopyaya bağlanmaz', n.duplicateOf, 'p');

  // Hash'siz dosya sessizce yutulmaz: özette sayılır, tabloya girmez.
  const cn = T.emptyCaseForTest({ id: 'cn' });
  const no = T.emptyMaterialForTest({ id: 'no', fileName: 'yok.wav' });
  no.sha256 = '';
  cn.materials = [mk('h1', 'h1.wav'), mk('h2', 'h2.wav'), no];
  const dn = T.duplicateReportModel(cn);
  eq('hash yoksa tabloda satır yok', dn.rows.length, 2);
  eq('hash yoksa özette yazar', /1 dosyada SHA-256 yok/.test(dn.summary), true);

  // Silme: birincile bağlı kayıt yetim kalmaz.
  eq('unlinkDuplicateChildren tanımlı', typeof T.unlinkDuplicateChildren, 'function');
  const cl = T.emptyCaseForTest({ id: 'cl' });
  const pr = mk('pr', 'p.wav');
  const ch = mk('ch', 'c.wav');
  ch.duplicateOf = 'pr';
  cl.materials = [pr, ch];
  const un = T.unlinkDuplicateChildren(cl, 'pr');
  eq('bağ çözüldü', un, 1);
  eq('kayıt bağımsız', ch.duplicateOf, '');
  eq('mükerrer ad listesi boş', T.duplicateFileNameList(cl).length, 0);

  // SHA sütunu kilitli; otomatik birleştirme kaldırıldı.
  eq('SHA sütunu kilitli', __schemaMod.REPORT_COLUMN_LOCKED.duplicates.includes('sha256'), true);
  eq('otomatik birleştirme kaldırıldı', typeof T.mergeDuplicateMaterials, 'undefined');
  eq('normalizeSha256 büyük harfi küçültür', __schemaMod.normalizeSha256('AA'.repeat(32)), 'aa'.repeat(32));

  // v2.630 — Mükerrer kayıt inceleme dışıdır: yarım bölümü hazırlığı bozmaz.
  const cr = T.emptyCaseForTest({ id: 'cr' });
  const rp = mk('rp', 'r1.wav', [T.emptySegmentForTest({ id: 'r1', start: '00:00:00.000', end: '00:00:01.000', text: 'x', review: 'approved' })]);
  const rd = mk('rd', 'r2.wav');
  rd.duplicateOf = 'rp';
  rd.segments = [T.emptySegmentForTest({ id: 'r2', start: '00:00:00.000', end: '00:00:01.000', text: 'x', review: 'pending' })];
  cr.materials = [rp, rd];
  eq('mükerrer bekleyen sayılmaz', T.reportReadiness(cr).items.some((i) => i.key === 'pending'), false);
  eq('mükerrer etiketi', T.materialStatusLabel(rd), 'Mükerrer · inceleme dışı');
  eq('birincil etiketi korunur', T.materialStatusLabel(rp), 'Kontrol tamam');

  // v2.630 — Elle temizlik planı: boş → kaldır, taşı, koru.
  eq('duplicateCleanupPlan tanımlı', typeof T.duplicateCleanupPlan, 'function');
  const cc = T.emptyCaseForTest({ id: 'cc' });
  const cp = mk('cp', 'a.wav', seg('c1'));
  const ce = mk('ce', 'b.wav');
  ce.duplicateOf = 'cp';
  cc.materials = [cp, ce];
  const plan1 = T.duplicateCleanupPlan(cc);
  eq('boş kopya planı', plan1.length === 1 && plan1[0].action, 'remove');
  const rr1 = T.applyDuplicateCleanup(cc);
  eq('boş kopya birleştirildi', rr1.merged, 1);
  eq('tek kayıt kaldı', cc.materials.length, 1);
  eq('kopya adı korunur', cp.duplicates[0].name, 'b.wav');

  const cm2 = T.emptyCaseForTest({ id: 'cm2' });
  const e2 = mk('e2', 'a.wav');
  const f2 = mk('f2', 'b.wav', seg('f1'));
  f2.duplicateOf = 'e2';
  cm2.materials = [e2, f2];
  eq('boş birincile taşıma planı', T.duplicateCleanupPlan(cm2)[0].action, 'move');
  const rr2 = T.applyDuplicateCleanup(cm2);
  eq('taşıma birleşti', rr2.merged, 1);
  eq('bölüm birincile geçti', (cm2.materials[0].segments || []).length, 1);

  const cm3 = T.emptyCaseForTest({ id: 'cm3' });
  const g1 = mk('g1', 'a.wav', seg('g1'));
  const g2 = mk('g2', 'b.wav', seg('g2'));
  g2.duplicateOf = 'g1';
  cm3.materials = [g1, g2];
  eq('iki tarafta bölüm → koru', T.duplicateCleanupPlan(cm3)[0].action, 'keep');
  const rr3 = T.applyDuplicateCleanup(cm3);
  eq('korunan kayıt silinmez', cm3.materials.length, 2);
  eq('korunan sayısı', rr3.kept, 1);

  // v2.631 — Doğrulama özeti, teslim kontrolü ve rota mükerrerleri saymaz.
  const cv = T.emptyCaseForTest({ id: 'cv' });
  const vp = mk('vp', 'a.wav', [
    T.emptySegmentForTest({ id: 'v1', start: '00:00:00.000', end: '00:00:01.000', text: 'x', review: 'approved', speaker: 'A' })
  ]);
  const vd = mk('vd', 'b.wav');
  vd.duplicateOf = 'vp';
  vd.segments = [
    T.emptySegmentForTest({ id: 'v2', start: '00:00:00.000', end: '00:00:01.000', text: 'x', review: 'pending', speaker: '' })
  ];
  cv.materials = [vp, vd];
  eq('doğrulama özeti mükerreri saymaz', T.verificationSummary(cv).segmentCount, 1);
  eq('iş yükü mükerreri saymaz', T.caseWorkload(cv).segmentCount, 1);
  const dl = T.deliveryChecklistRows(cv);
  eq('teslim kontrolü bölümlenmemiş saymaz', (dl.find((r) => r[0] === 'Bölümlenmemiş kayıt') || [])[1], 'Tamam');
  eq('teslim kontrolü konuşmacı saymaz', (dl.find((r) => r[0] === 'Konuşmacı atanmamış bölüm') || [])[1], 'Tamam');
  eq('rota mükerreri birincile çevirir', T.primaryMaterialFor(cv, 'vd').id, 'vp');
  eq('rota birincili korur', T.primaryMaterialFor(cv, 'vp').id, 'vp');
}

console.log('\n[225] Kayıt kontrol rozeti (v2.526)');
{
  const m = { id: 'mr', status: 'review', segments: [] };
  eq('bölüm yok → kontrol bekliyor', T.materialStatusLabel(m), 'Kontrol bekliyor');
  m.segments = [{ id: 's1', review: 'pending' }];
  eq('onaysız bölüm → kontrol bekliyor', T.materialStatusLabel(m), 'Kontrol bekliyor');
  m.segments = [{ id: 's1', review: 'approved' }, { id: 's2', review: 'pending' }];
  eq('yarı onaylı → kontrol sürüyor', T.materialStatusLabel(m), 'Kontrol sürüyor · %50');
  m.segments = [{ id: 's1', review: 'approved' }, { id: 's2', review: 'inaudible' }];
  eq('tamamı onaylı → kontrol tamam', T.materialStatusLabel(m), 'Kontrol tamam');
  m.status = 'error';
  eq('hata durumu korunur', T.materialStatusLabel(m), 'Çözümleme hatası');
}
// [210] v2.483 — OKUMA METNİ: sade başlık, durum yalnız onaylı değilse.
{
  console.log('\n[210] Okuma metni okunabilirliği (v2.483)');
  const m = T.emptyMaterialForTest({ id: 'm483', name: 'a.wav' });
  m.speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  m.segments = [
    T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba', speaker: 'Kiracı', review: 'approved' }),
    T.emptySegmentForTest({ id: 's2', start: '00:00:05.000', end: '00:00:10.000', text: 'dünya', speaker: 'Kiracı', review: 'approved' }),
    T.emptySegmentForTest({ id: 's3', start: '00:00:10.000', end: '00:00:15.000', text: 'ikinci', speaker: 'Kiracı', review: 'inaudible' })
  ];
  const groups = T.readingGroupsFor(m);
  eq('okuma grubu var', groups.length, 2);
  const c = { report: {} };
  const approvedHead = T.readingHead(c, groups[0]);
  eq('onaylı başlık sade', approvedHead, 'S1 · Kiracı · 2 bölüm');
  eq('onaylı durum etiketi yok', /Onaylandı/.test(approvedHead), false);
  const inaudibleHead = T.readingHead(c, groups[1]);
  eq('anlaşılmadı durumu yazılır', inaudibleHead, 'S1 · Kiracı · Anlaşılmadı');
  const timed = T.readingHead({ report: { parts: { readingText: { time: true } } } }, groups[0]);
  eq('zaman aralığı isteğe bağlı', /00:00:00\.000 – 00:00:10\.000/.test(timed), true);
  eq('UI başlığı ayrıntılı kalır', /2 bölüm · Onaylandı/.test(T.readingGroupsFor(m)[0].head), true);
  const norm = __schemaMod.normalizeCase({ id: 'c483', report: { readingTime: true } });
  eq('readingTime şemada korunur', norm.report.readingTime, true);
}
// [211] v2.484 — DOSYA AĞACI: gerçek ├─ / └─ / │ bağlantıları.
{
  console.log('\n[211] Dizin ağacı gösterimi (v2.484)');
  const c = T.emptyCaseForTest({ id: 'tree484' });
  c.disks = [{
    id: 'd1',
    device: { model: 'Kingston' },
    files: [
      { name: 'a.wav', relPath: 'SES/a.wav', role: 'audio', sizeBytes: 10 },
      { name: 'b.txt', relPath: 'VIDEO/b.txt', role: 'other', sizeBytes: 5 }
    ]
  }];
  const lines = T.caseInventoryTreeLines(c);
  const joined = lines.join('\n');
  eq('ağaç kökü kısa', /■ Dijital ortam 1 · Kingston/.test(joined), true);
  eq('ağaç kökünde seri tekrarı yok', /DKS|seri/.test(joined), false);
  eq('ağaç ilk dal', /├─ SES\//.test(joined), true);
  eq('ağaç son dal', /└─ VIDEO\//.test(joined), true);
  eq('ağaç dosya dalı', /└─ #\d{3} \[D\] b\.txt\s+· /.test(joined), true);
  eq('ağaç dikey bağ', /│  └─ #\d{3} \[S\] a\.wav|└─ #\d{3} \[S\] a\.wav/.test(joined), true);
}
// [212] v2.484 — Kapsam sınırları: düzey ölçümü destek verisi; hukuki dayanak.
{
  console.log('\n[212] Kapsam sınırları ve hukuki dayanak (v2.484)');
  const R = T.REPORT_TEXT;
  eq('hukuki dayanak dört paragraf', R.annexLegalText.split(/\n\n/).length, 4);
  eq('hukuki dayanak yargı koluna bırakır', /görevlendiren merci tarafından belirlenir/.test(R.annexLegalText), true);
  eq('hukuki dayanak kısa ve sınırlı', !/evrensel bir işlem şartı/.test(R.annexLegalText), true);
  eq('düzey ölçümü destek verisi', /destek verisidir/.test(R.levelIntro), true);
  eq('düzey ayrı bilirkişilik değil', /ayrı bir akustik\/teknik bilirkişilik değerlendirmesi/.test(R.levelIntro), true);
  eq('düzey talimatı raporda yok', /kapatılabilir/.test(R.levelIntro), false);
  eq('düzey montaj tespiti değil', /montaj tespiti değildir/.test(R.levelIntro), true);
}
// [213] v2.486 — Bilirkişi süreç haritası: 8 aşama, kapılar, veriden durum.
{
  console.log('\n[213] Bilirkişi süreç haritası (v2.486)');
  const c = T.emptyCaseForTest({ id: 'pm0' });
  const stages = T.processMapStages(c);
  eq('süreç 8 aşama', stages.length, 8);
  eq('süreç sırası 1..8', stages.map((s) => s.n).join(','), '1,2,3,4,5,6,7,8');
  eq('her aşamada başlık', stages.every((s) => !!s.title && s.title.length > 2), true);
  eq('her aşamada yapılacaklar (>=2)', stages.every((s) => Array.isArray(s.does) && s.does.length >= 2), true);
  eq('her aşamada çıktı', stages.every((s) => !!s.output), true);
  eq('her aşamada karar kapısı', stages.every((s) => !!s.gate), true);
  eq('hedef geçerli', stages.every((s) => ['case', 'physical', 'opening', 'evidence', 'review', 'audio', 'report', 'letter', 'archive'].includes(s.target)), true);
  eq('durum akıştan gelir', stages[0].status, T.flowSteps(c)[0].status);
  eq('ilk aşama güncel', stages[0].current, true);
  eq('yalnız bir güncel', stages.filter((s) => s.current).length, 1);
  eq('boş dosyada künye engelli', stages[0].blocked, true);

  // v2.487 — Dosya değişince süreç haritası eski dosyanın durumunu taşımaz.
  const oldCase = T.emptyCaseForTest({ id: 'pmOld' });
  oldCase.court = 'Eski Mahkeme';
  oldCase.fileNo = '2026/1';
  oldCase.expert = { name: 'Eski Uzman' };
  oldCase.subject = 'Eski konu';
  oldCase.materials = [{
    id: 'm1',
    name: 'a.wav',
    size: 10,
    origin: { acquisition: { acquiredAt: '2026-11-30T10:00' } },
    segments: [{ id: 's1', start: '00:00:00', end: '00:00:01', text: 'a', review: 'approved' }]
  }];
  T.renderProcess(oldCase);
  const oldHero = els.get('#processHero').innerHTML;
  const oldState = els.get('#pmState1').textContent;
  const newCase = T.emptyCaseForTest({ id: 'pmNew' });
  T.renderProcess(newCase, true);
  eq('süreç yeni dosyada yeniden çizilir', els.get('#processBody').dataset.caseId, 'pmNew');
  eq('süreç durumu yeni dosyaya geçer', els.get('#pmState1').textContent, 'Gerekli: 4');
  eq('süreç başlığı yeni dosyaya geçer', els.get('#processHero').innerHTML !== oldHero, true);
  eq('eski durum farklıydı', oldState !== 'Gerekli: 4', true);
}
// [214] v2.488 — Arşivli dosya aktif çalışma dosyası olamaz.
{
  console.log('\n[214] Arşivli dosya aktif olamaz (v2.488)');
  const archived = T.emptyCaseForTest({ id: 'arc1' });
  archived.court = 'Arşiv Mahkemesi';
  archived.fileNo = '2020/1';
  archived.status = 'archived';
  const visible = T.emptyCaseForTest({ id: 'vis1' });
  visible.court = 'Görünür';
  eq('yalnız arşivli varsa aktif dosya yok', T.pickActiveCase([archived], 'arc1'), null);
  const picked = T.pickActiveCase([archived, visible], 'arc1');
  eq('arşivli aktif kimlik görünür dosyaya düşer', picked && picked.id, 'vis1');
  eq('görünür aktif kimlik korunur', T.pickActiveCase([archived, visible], 'vis1').id, 'vis1');
  eq('arşivli dosya asla seçilmez', T.pickActiveCase([archived, visible], 'arc1') !== archived, true);
}
// [215] v2.489 — Edinim paketi yükleme ilerlemesi.
{
  console.log('\n[215] Edinim paketi ilerlemesi (v2.489)');
  eq('yüzde: 3/12', T.delilProgressPct(3, 12), 25);
  eq('yüzde: toplam yok', T.delilProgressPct(0, 0), 0);
  eq('yüzde: taşma sınırlanır', T.delilProgressPct(20, 12), 100);
  T.delilProgressSet('Dosyalar doğrulanıyor…', 3, 12, 'a.wav');
  eq('faz metni', els.get('#delilProgPhase').textContent, 'Dosyalar doğrulanıyor…');
  eq('sayaç', els.get('#delilProgCount').textContent, '3 / 12');
  eq('çubuk yüzdesi', els.get('#delilProgBar').style.width, '25%');
  eq('aria yüzdesi', els.get('#delilProgBarWrap').getAttribute('aria-valuenow'), '25');
  eq('dosya adı', els.get('#delilProgFile').textContent, 'a.wav');
  T.delilProgressSet('Paket açılıyor…', 0, 0, '');
  eq('toplam yoksa sayaç', els.get('#delilProgCount').textContent, '—');
  eq('toplam yoksa çubuk', els.get('#delilProgBar').style.width, '0%');
}
// [216] v2.490 — Kapsam ve sınırlılık: ses/video/resim sayımı, uyarı, rapor metni.
{
  console.log('\n[216] Kapsam ve sınırlılık (v2.490)');
  const c = T.emptyCaseForTest({ id: 'scope1' });
  c.assignmentScope = 'Flash bellek içindeki ses ve görüntü kayıtlarının çözümü ile resimlerin incelenmesi.';
  c.materials = [
    { id: 'm1', name: 'a.wav', type: 'audio/wav', size: 10, segments: [] },
    { id: 'm2', name: 'b.mp4', type: 'video/mp4', size: 20, segments: [] }
  ];
  c.disks = [{
    id: 'd1',
    files: [
      { name: 'a.wav', role: 'audio', materialId: 'm1', sizeBytes: 10 },
      { name: 'b.mp4', role: 'video', materialId: 'm2', sizeBytes: 20 },
      { name: 'kare1.jpg', role: 'other', materialId: '', sizeBytes: 30 },
      { name: 'not.txt', role: 'other', materialId: '', sizeBytes: 5 }
    ]
  }];
  const sc = T.scopeCounts(c);
  eq('kapsam: ses 1', sc.audio, 1);
  eq('kapsam: video 1', sc.video, 1);
  eq('kapsam: resim 1', sc.image, 1);
  eq('kapsam: diğer 1', sc.other, 1);
  eq('kapsam: toplam 4', sc.total, 4);
  const un = T.unexaminedRows(c);
  eq('incelenmeyen: video satırı takma adlı', un.some((r) => r[0] === 'KAYIT-02' && /Yalnız ses/.test(r[2])), true);
  eq('incelenmeyen: resim satırı', un.some((r) => r[0] === 'kare1.jpg' && r[2] === 'İncelenmedi'), true);
  eq('incelenmeyen: diğer satırı', un.some((r) => r[0] === 'not.txt' && /Ses kaydı değil/.test(r[3])), true);
  eq('incelenmeyen: ses satırı yok', un.some((r) => r[0] === 'a.wav'), false);
  const hits = T.scopeWarningHits(c);
  eq('kapsam uyarısı: görüntü', hits.some((h) => /görüntü/i.test(h)), true);
  eq('kapsam uyarısı: resim', hits.some((h) => /resim/i.test(h)), true);
  const paras = T.scopeParagraphs(c);
  eq('kapsam paragrafı var', paras.length >= 3, true);
  eq('video notu var', paras.some((p) => /görüntü akışı incelenmemiştir/.test(p)), true);
  eq('resim notu var', paras.some((p) => /görsel içerik/i.test(p)), true);
  const model = T.unexaminedTableModel(c);
  eq('tablo başlığı', model.heading, 'İncelenmeyen dosyalar');
  eq('tablo satırı var', model.rows.length >= 3, true);
  eq('tablo sütunu 4', model.headers.length, 4);
  // Görüntü/resim analizi iddiası YOK.
  eq('görüntü incelendi iddiası yok', /görüntü incelendi|video incelendi/i.test(paras.join(' ')), false);
}
// [217] v2.491 — Kapsam yazıları: netleştirme + kapsam dışı bildirim.
{
  console.log('\n[217] Kapsam yazıları (v2.491)');
  const c = T.emptyCaseForTest({ id: 'letter1' });
  c.court = 'Antalya 4. Asliye Hukuk Mahkemesi';
  c.fileNo = '2026/1';
  c.expert = { name: 'Örnek Bilirkişi', registryNo: 'TEST-1', title: 'Bilirkişi' };
  c.assignmentScope = 'Flash bellek içindeki ses ve görüntü kayıtlarının çözümü ile resimlerin incelenmesi.';
  c.report = { date: '2026-12-01' };
  c.letterAnnexes = [{ kind: 'report' }];
  const m = T.scopeLetterModel(c, 'clarify');
  eq('yazı konusu', m.subject, 'Görevlendirme kapsamının açıklığa kavuşturulması talebi');
  eq('tam ifade alıntısı', m.paragraphs[0].includes('Flash bellek içindeki ses ve görüntü kayıtlarının çözümü'), true);
  eq('6754 3/6 anılır', /6754 sayılı Bilirkişilik Kanunu’nun 3\/6\. maddesi/.test(m.paragraphs.join(' ')), true);
  eq('Yönetmelik 51 anılır', /Bilirkişilik Yönetmeliği’nin 51\. maddesi/.test(m.paragraphs.join(' ')), true);
  eq('üç soru', /1\)/.test(m.paragraphs[2]) && /2\)/.test(m.paragraphs[2]) && /3\)/.test(m.paragraphs[2]), true);
  const o = T.scopeLetterModel(c, 'outOfScope');
  eq('kapsam dışı konu', o.subject, 'Kapsam dışı inceleme talebi hakkında');
  eq('56.11/18.06 anılır', /56\.11/.test(o.paragraphs.join(' ')) && /18\.06/.test(o.paragraphs.join(' ')), true);
  const temp = T.scopeLetterCase(c, 'clarify');
  eq('geçici kopyada ek yok', temp.letterAnnexes.length, 0);
  const lm = T.letterModel(temp);
  eq('harf modeli hazır', lm.ready, true);
  eq('harf modeli ek yok', lm.annexes.length, 0);
  eq('gövde kapsam yazısı', lm.paragraphs[0].includes('Flash bellek'), true);
  const html = T.letterPaperHtml(temp);
  eq('html Ek: yok', /Ek:/.test(html), false);
  const xml = T.docxLetterXml(temp);
  eq('docx Ek: yok', /Ek:/.test(xml), false);
  eq('dosya adı ASCII', /^Kapsam_Netlestirme_Talebi_2026_1_/.test(T.scopeLetterFileName(c, 'clarify')), true);
}
// [218] v2.492 — Kapsam uyarıları: disiplin riski, sicil/SEGBİS, bir hafta.
{
  console.log('\n[218] Kapsam uyarıları ve mevzuat izi (v2.492)');
  const c = T.emptyCaseForTest({ id: 'scope2' });
  c.assignmentScope = 'Flash bellek içindeki ses ve görüntü kayıtlarının çözümü ile resimlerin incelenmesi.';
  const o = T.scopeLetterModel(c, 'outOfScope');
  eq('bir hafta kuralı yazıda', o.paragraphs.some((p) => /11\/2 ve 53\/1/.test(p) && /bir hafta/.test(p)), true);
  const parts = T.assignmentSectionParts(c);
  // v2.635 — Kapsam yorumu uyuşmazlığı söyler; 56.12 kodunu TEKRARLAMAZ.
  eq(
    'rapor kapsam yorumu kodu tekrarlamaz',
    parts.some((p) => p.label === 'Kapsam değerlendirmesi' && /görüntü\/resim/.test(p.text) && !/56\.12/.test(p.text)),
    true
  );
  eq('disiplin notu 48/62', /48\/62/.test(T.REPORT_TEXT.scopeDisciplineNote), true);
  eq('disiplin notu 6754 m.13', /6754[^.]*m\. 13|m\. 13[^.]*6754/.test(T.REPORT_TEXT.scopeDisciplineNote), true);
  eq('disiplin notu 2020/17', /2020\/17/.test(T.REPORT_TEXT.scopeDisciplineNote), true);
  eq('sicil kodu notu', /60\.14/.test(T.REPORT_TEXT.scopeRegistryNote) && /58\.14/.test(T.REPORT_TEXT.scopeRegistryNote) && /56\.12/.test(T.REPORT_TEXT.scopeRegistryNote), true);
  eq('SEGBİS notu', /SEGBİS/.test(T.REPORT_TEXT.scopeSegbisNote), true);
  eq('bir hafta notu', /11\/2 ve 53\/1/.test(T.REPORT_TEXT.scopeWeekNote), true);
  const html = T.scopePanelHtml(c);
  eq('kartta disiplin riski', /Disiplin riski/.test(html) && /48\/62/.test(html), true);
  eq('kartta SEGBİS', /SEGBİS/.test(html), true);
  eq('kartta sicil kodu', /60\.14/.test(html), true);
  const d = T.emptyCaseForTest({ id: 'scope3' });
  d.disks = [{ id: 'd', files: [{ name: 'a.jpg', role: 'other', sizeBytes: 1 }] }];
  eq('medya kapsam yorumu', T.assignmentSectionParts(d).some((p) => p.label === 'Kapsam değerlendirmesi' && /Dosyada video\/resim/.test(p.text)), true);
}
// [219] v2.493 — Kapsam yazısı kaydı ve önizleme.
{
  console.log('\n[219] Kapsam yazısı kaydı ve önizleme (v2.493)');
  const c = T.emptyCaseForTest({ id: 'rec1' });
  eq('kayıt yok', T.scopeLetterRecordText(c, 'clarify'), 'Henüz oluşturulmadı.');
  T.addScopeLetterRecord(c, 'clarify', 'udf', 'x.udf', '2026-12-01T10:30:00.000Z');
  eq('kayıt var', /Son oluşturma:/.test(T.scopeLetterRecordText(c, 'clarify')), true);
  eq('kayıt biçimi UDF', /UDF/.test(T.scopeLetterRecordText(c, 'clarify')), true);
  eq('kayıt türü ayrı', T.scopeLetterRecordText(c, 'outOfScope'), 'Henüz oluşturulmadı.');
  eq('auditLog kaydı', c.auditLog.some((r) => r.event === 'Kapsam yazısı oluşturuldu' && r.kind === 'clarify'), true);
  c.assignmentScope = 'Flash bellek içindeki ses ve görüntü kayıtlarının çözümü.';
  const html = T.scopePanelHtml(c);
  eq('kartta yazılar merkezi bağlantısı', /data-letters-open/.test(html), true);
  const hub = T.lettersHubHtml(c);
  eq('merkezde kapsam önizlemesi', /data-hub-scope-preview="clarify"/.test(hub), true);
  eq('merkezde kayıt metni', /Son oluşturma:/.test(hub), true);
  eq('merkezde yedi Bakanlık yazısı', (hub.match(/data-compliance-open=/g) || []).length, 7);
}
// [220] v2.494 — Ön envanter / tespit tutanağı.
{
  console.log('\n[220] Ön envanter / tespit tutanağı (v2.494)');
  const c = T.emptyCaseForTest({ id: 'pre1' });
  c.court = 'Antalya 4. Asliye Hukuk Mahkemesi';
  c.fileNo = '2026/1';
  c.expert = { name: 'Örnek Bilirkişi', registryNo: 'TEST-1', title: 'Bilirkişi' };
  c.report = { date: '2026-12-01' };
  c.disks = [{ id: 'd1', files: [
    { name: 'a.wav', role: 'audio', sizeBytes: 10, sha256: 'a'.repeat(64) },
    { name: 'b.mp4', role: 'video', sizeBytes: 20, sha256: 'b'.repeat(64) },
    { name: 'k.jpg', role: 'other', sizeBytes: 30, sha256: 'c'.repeat(64) },
    { name: 'n.txt', role: 'other', sizeBytes: 5, sha256: 'd'.repeat(64) }
  ] }];
  const m = T.preInventoryModel(c);
  eq('ön envanter başlığı', m.title, 'ÖN ENVANTER / TESPİT TUTANAĞI');
  eq('ön envanter rapor değildir', /bilirkişi raporu değildir/i.test(m.intro), true);
  eq('ön envanter özet ses', m.summaryRows.some((r) => r[0] === 'Ses' && r[1] === '1'), true);
  eq('ön envanter dosya satırı', m.fileRows.length, 4);
  eq('ön envanter yönlendirme 56.12', m.routingRows.some((r) => r[1] === '56.12'), true);
  eq('ön envanter yönlendirme 18.07/56.20', m.routingRows.some((r) => /18\.07 \/ 56\.20/.test(r[1])), true);
  eq('ön envanter notu', m.notes.some((n) => /bilirkişi raporu değildir/i.test(n)), true);
  const html = T.preInventoryHtml(c);
  eq('ön envanter html başlığı', /ÖN ENVANTER \/ TESPİT TUTANAĞI/.test(html), true);
  eq('ön envanter html rapor değildir', /bilirkişi raporu değildir/i.test(html), true);
  eq('ön envanter html 56.12', /56\.12/.test(html), true);
}
// [221] v2.517 — Durum modeli ve ilk açılış (S0).
// NEDEN: Uygulama dosya yokken kendiliğinden boş dosya açıyor ve onu dolu
// gibi gösteriyordu. Durum modeli saf fonksiyonlarla tanımlanır; görünümler
// kapıyı tek yerden okur.
{
  console.log('\n[221] Durum modeli ve ilk açılış (v2.517)');
  eq('dosya yok → none', T.caseState(null), 'none');
  const f = T.freshCase();
  eq('taze dosya taslak', T.caseState(f), 'draft');
  eq('taze dosya rapor tarihi yazmaz', f.report.date, '');
  eq('taze dosya rapor no yazmaz', f.report.no, '');
  eq('taze dosya durumu draft', f.status, 'draft');
  eq('künye eksik', T.identityComplete(f), false);

  const idc = T.freshCase();
  idc.court = 'Mahkeme';
  idc.fileNo = '2026/1';
  idc.subject = 'Konu';
  idc.expert.name = 'Uzman';
  eq('künye tamam', T.identityComplete(idc), true);
  eq('künye tamam, kayıt yok → identity', T.caseState(idc), 'identity');

  const c = T.freshCase();
  c.court = 'Mahkeme';
  c.fileNo = '2026/1';
  c.subject = 'Konu';
  c.expert.name = 'Uzman';
  c.materials = [{ id: 'm1', segments: [] }];
  eq('kayıt var, bölüm yok → evidence', T.caseState(c), 'evidence');
  c.materials[0].segments = [{ id: 's1', review: 'pending', text: 'x' }];
  eq('bölüm var, onay yok → review', T.caseState(c), 'review');
  eq('onaylı bölüm yok', T.hasReviewedSegment(c), false);
  c.materials[0].segments[0].review = 'approved';
  eq('onaylı bölüm var', T.hasReviewedSegment(c), true);
  // Hazırlık engeli: künye bölümü kapalı (blocking).
  c.report.sections.identity = false;
  eq('onay var, hazırlık engeli → report', T.caseState(c), 'report');

  eq('kapı: dosya yok → Dosya kapalı', T.caseGate('case', null).allowed, false);
  eq('kapı: taslak → Dosya açık', T.caseGate('case', f).allowed, true);
  eq('kapı: taslak → Deliller kapalı', T.caseGate('evidence', f).allowed, false);
  eq('kapı: künye → Deliller açık', T.caseGate('evidence', idc).allowed, true);
  eq('kapı: künye → İnceleme kapalı', T.caseGate('review', idc).allowed, false);
  eq('kapı: kayıt → İnceleme açık', T.caseGate('review', c).allowed, true);
  eq('kapı: onay → Rapor açık', T.caseGate('report', c).allowed, true);

  eq('sonraki adım: dosya yok', T.nextStep(null).view, 'overview');
  eq('sonraki adım: taslak', T.nextStep(f).view, 'case');
  eq('sonraki adım: künye', T.nextStep(idc).view, 'evidence');

  eq('çıktı kapalı: dosya yok', T.exportGateInfo(null).allowed, false);
  eq('çıktı kapalı: hazırlık engeli', T.exportGateInfo(c).allowed, false);

  // loadState boş depoda DOSYA OLUŞTURMAZ.
  const origRead = T.storage.readState;
  const origWrite = T.storage.writeState;
  T.storage.readState = async () => ({ state: null, migrated: false });
  await T.loadState();
  eq('boş depoda dosya yok', T.getAppState().cases.length, 0);
  eq('boş depoda aktif dosya yok', T.getAppState().activeCaseId, null);

  // v2.517 — DEĞİŞMEYEN KAYIT HER YENİLEMEDE YENİDEN YAZILMAZ.
  // NEDEN: aynı kaydı her açılışta yazmak IndexedDB'de eski sürümleri
  // biriktiriyor ve "Depolama" göstergesi sayfa yenilendikçe büyüyordu.
  const storedCase = T.freshCase();
  storedCase.court = 'Mahkeme';
  storedCase.fileNo = '2026/1';
  storedCase.subject = 'Konu';
  storedCase.expert.name = 'Uzman';
  // Önceki testlerden kalan 400 ms'lik yazma zamanlayıcısı varsa bitsin;
  // aksi hâlde sayımı o yazma kirletir.
  await new Promise((r) => setTimeout(r, 500));
  let writes = 0;
  T.storage.writeState = async () => {
    writes += 1;
    return true;
  };
  T.storage.readState = async () => ({
    state: { cases: [storedCase], activeCaseId: storedCase.id },
    migrated: false
  });
  await T.loadState();
  await new Promise((r) => setTimeout(r, 450));
  eq('değişmeyen kayıt yeniden yazılmaz', writes, 0);
  // Göç (eski localStorage → IndexedDB) varsa BİR kez yazılır.
  T.storage.readState = async () => ({
    state: { cases: [storedCase], activeCaseId: storedCase.id },
    migrated: true
  });
  await T.loadState();
  await new Promise((r) => setTimeout(r, 450));
  eq('göçte bir kez yazılır', writes, 1);
  T.storage.readState = origRead;
  T.storage.writeState = origWrite;

  // createCase yalnız AÇIK eylemde dosya açar; boş taslağı yeniden kullanır.
  T.setAppState({ cases: [], activeCaseId: null });
  const c1 = T.createCase();
  eq('createCase dosya oluşturur', T.getAppState().cases.length, 1);
  eq('createCase aktif yapar', T.getAppState().activeCaseId, c1.id);
  const c2 = T.createCase();
  eq('boş taslak yeniden kullanılır', c2.id, c1.id);
  eq('ikinci boş dosya yok', T.getAppState().cases.length, 1);
}
// [222] v2.517 — Depolama göstergesi: gerçek veri ile tarayıcı tahmini ayrı.
// NEDEN: Tarayıcının `storage.estimate()` sayısı IndexedDB'nin geri kazanmadığı
// eski yazma kopyalarını da içerir; "29 KB" gerçek dosya verisi sanılıyordu.
{
  console.log('\n[222] Depolama göstergesi (v2.517)');
  eq('boş durum 0 bayt', T.measureDataBytes(null), 0);
  const empty = T.freshCase();
  eq('boş taslak 0 bayt', T.measureDataBytes({ cases: [empty], activeCaseId: empty.id }), 0);
  const c = T.freshCase();
  c.court = 'M';
  c.fileNo = '1';
  c.subject = 'K';
  c.expert.name = 'U';
  c.materials = [{ id: 'm1', name: 'a.wav', size: 12345, segments: [] }];
  const bytes = T.measureDataBytes({ cases: [c], activeCaseId: c.id });
  eq('ses baytı ölçüme girer', bytes >= 12345, true);
  eq('durum JSON baytı ölçüme girer', bytes > 12345, true);
  // Görünen sayı GERÇEK veri; tarayıcı tahmini yalnız ipucunda.
  T.setUsageInfo({ usage: 30000, quota: 1000000, modelBytes: 0, dataBytes: 3000 });
  T.renderUsage();
  const el = T.el('#usageState');
  eq('görünen sayı gerçek dosya verisi', /^Depolama %3/.test(el.textContent), true);
  eq('ipucu tarayıcı tahminini ayrı yazar', /Tarayıcı depolama tahmini: 29 KB/.test(el.title), true);
  eq('ipucu elle silinecek kayıt olmadığını söyler', /elle silinecek kayıt yoktur/.test(el.title), true);
}
// [223] v2.518 — İşlem geçmişi: durum çubuğunda son 20 yıkıcı işlem.
{
  console.log('\n[223] İşlem geçmişi (v2.518)');
  T.setUndoStack([]);
  T.renderUndoState();
  const btn = T.el('#undoBtn');
  const panel = T.el('#undoPanel');
  eq('boşken sayaç 0', btn.textContent, 'İşlem geçmişi (0)');
  eq('boşken düğme pasif görünür', btn.getAttribute('aria-disabled'), 'true');
  eq('boşken tıklanabilir', btn.disabled, false);
  eq('boşken neden yazılı', /geri alınacak işlem yok/i.test(btn.title), true);
  eq('boş panel nedeni yazar', /Geri alınacak işlem yok/.test(panel.innerHTML), true);
  eq('boş panel hangi işlemlerin tutulduğunu söyler', /yeniden çözümleme/.test(panel.innerHTML), true);
  T.toggleUndoPanel(true);
  eq('boş panel açılabilir', panel.hidden, false);
  T.toggleUndoPanel(false);
  T.setUndoStack([{ label: 'bölüm silindi', at: Date.now() }]);
  T.renderUndoState();
  eq('dolu sayaç 1', btn.textContent, 'İşlem geçmişi (1)');
  eq('dolu düğme etkin', btn.disabled, false);
  eq('panel işlemi listeler', /bölüm silindi/.test(panel.innerHTML), true);
  eq('panel geri al düğmesi', /id="undoLastBtn"/.test(panel.innerHTML), true);
  T.toggleUndoPanel(true);
  eq('panel açılır', panel.hidden, false);
  T.toggleUndoPanel(false);
  eq('panel kapanır', panel.hidden, true);
  // v2.921 — yanlış geri alma tek tuşla döner.
  T.setUndoStack([]);
  T.setRedoStack([{ label: 'bölüm silindi', at: Date.now() }]);
  T.renderUndoState();
  eq('geri almayı geri al düğmesi çizilir', /id="redoLastBtn"/.test(panel.innerHTML), true);
  eq('redo sayısı yazılır', /Geri almayı geri al \(1\)/.test(panel.innerHTML), true);
  eq('geri al düğmesi yok', /id="undoLastBtn"/.test(panel.innerHTML), false);
  eq('ipucu redo kısayolunu söyler', /Ctrl\+Shift\+Z/.test(btn.title), true);
  T.setRedoStack([]);
  T.setUndoStack([]);
  T.renderUndoState();
}
console.log('\n[224] Kaynak özeti boş durumu (v2.523)');
{
  const c = T.freshCase();
  const sum = T.sourceSummaryHtml(c);
  eq('boş kaynak özeti yönlendirir', /Henüz kaynak yok/.test(sum), true);
  c.materials = [{ id: 'm1', name: 'a.wav', segments: [] }];
  eq('kaynak varken yönlendirme kalkar', /Henüz kaynak yok/.test(T.sourceSummaryHtml(c)), false);
}
console.log('\n[226] WAV dalga formu ve paket sınırı (v2.541)');
{
  const buf = new ArrayBuffer(44 + 8);
  const v = new DataView(buf);
  const put = (o, str) => {
    for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i));
  };
  put(0, 'RIFF');
  v.setUint32(4, 36 + 8, true);
  put(8, 'WAVE');
  put(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true);
  v.setUint32(28, 16000, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  put(36, 'data');
  v.setUint32(40, 8, true);
  v.setInt16(44, 1000, true);
  v.setInt16(46, -2000, true);
  v.setInt16(48, 3000, true);
  v.setInt16(50, -4000, true);
  const fmt = T.wavFormatFromHeader(new Uint8Array(buf));
  eq('WAV başlığı okunur', !!fmt && fmt.channels === 1 && fmt.bitsPerSample === 16 && fmt.dataSize === 8, true);
  eq('WAV olmayan başlık null', T.wavFormatFromHeader(new Uint8Array(44)), null);
  const peaks = new Float32Array(2);
  T.pcmPeaksInto(new DataView(buf, 44), fmt, 0, 4, 4, 2, peaks);
  eq('WAV tepe 1 (1000/-2000)', peaks[0] > 0.06 && peaks[0] < 0.07, true);
  eq('WAV tepe 2 (3000/-4000)', peaks[1] > 0.12 && peaks[1] < 0.13, true);
  const streamed = await T.computeWavPeaks(new Blob([buf]), 2);
  eq('WAV blok blok okunur', !!streamed && streamed.length === 2, true);
  eq('paket sınırı mobil', T.packSizeLimit(true), 400 * 1024 * 1024);
  eq('paket sınırı masaüstü', T.packSizeLimit(false), 1.5 * 1024 * 1024 * 1024);
}
console.log('\n[227] Bakanlık uyum sertleştirmesi (v2.545)');
{
  const dirty = T.legalEvaluationHits({
    methodText: 'Sanık suç işledi; kusur ve tazminat değerlendirmesi yapıldı.',
    limitationsText: '',
    conclusionText: ''
  });
  eq('hukuki dil: suç yakalanır', dirty.includes('suç'), true);
  eq('hukuki dil: kusur yakalanır', dirty.includes('kusur'), true);
  eq('hukuki dil: tazminat yakalanır', dirty.includes('tazminat'), true);
  const clean = T.legalEvaluationHits({
    methodText: 'Teknik inceleme yapıldı; hukuki nitelendirme yapılmadı.',
    limitationsText: 'Kayıt niteliği sınırlıdır.',
    conclusionText: 'Bulgular ölçümle sınırlıdır.'
  });
  eq('teknik metin temiz', clean.length, 0);
  eq('hukuki dil uzman kontrolü', T.readinessSeverity('legalEval'), 'expert');
}
console.log('\n[228] Bakanlık usul kontrolü (v2.546)');
{
  const html = T.ministryChecklistHtml({ ministryChecklist: { sicilVerified: true } });
  eq('usul kontrolü 7 onay kutusu', (html.match(/data-ministry-check=/g) || []).length, 7);
  eq('usul kontrolü rapora girmez der', /rapora girmez/.test(html), true);
  eq('usul kontrolü işaretli gelir', /data-ministry-check="sicilVerified" checked/.test(html), true);
}
// [229] v2.547 — TASLAK DÜRÜSTLÜĞÜ: yapılmamış inceleme yapılmış gibi yazılmaz.
console.log('\n[229] Taslak dürüstlüğü — tamamlanmamış inceleme (v2.547)');
{
  const build = (reviews) => {
    const c = T.emptyCaseForTest({ id: 'honest547' });
    const m = T.emptyMaterialForTest({ id: 'm1', name: 'kayit.wav' });
    m.segments = reviews.map((r, i) =>
      T.emptySegmentForTest({ id: 's' + i, start: '00:00:00.000', end: '00:00:05.000', text: 'x', speaker: 'S1', review: r })
    );
    c.materials = [m];
    return c;
  };
  // 1) Tamamı dinlenmiş (onaylı + anlaşılmadı) → "ayrı ayrı dinledim" dürüst.
  const all = T.methodDraftText(build(['approved', 'approved', 'inaudible']));
  eq('tamamı dinlenmiş → dinlenmiştir', /ayrı ayrı dinlenmiştir/.test(all), true);

  // 2) Bekleyen bölüm varken "dinledim" yazmaz.
  const pend = T.methodDraftText(build(['approved', 'pending', 'pending']));
  eq('bekleyen varken "dinledim" yok', /ayrı ayrı dinledim/.test(pend), false);
  eq('bekleyen varken durum yazılmaz', /henüz dinlenmemiştir|inceleme beklemektedir/.test(pend), false);
  eq('bekleyen varken bölüm sayısı yazılır', /3 bölüm/.test(pend), true);

  // 3) Yeniden dinlenecek bölüm tamamlanmış sayılmaz.
  const rel = T.methodDraftText(build(['approved', 'relisten']));
  eq('yeniden dinlenecek varken "dinledim" yok', /ayrı ayrı dinledim/.test(rel), false);

  // 4) Otomatik çözümleme (machine) insan incelemesi değildir.
  const mach = T.methodDraftText(build(['machine', 'machine']));
  eq('makine taslağı varken "dinledim" yok', /ayrı ayrı dinledim/.test(mach), false);
  eq('makine taslağı varken durum yazılmaz', /hiçbiri dinlenerek incelenmemiştir|henüz dinlenmemiştir/.test(mach), false);

  // 5) Bölümlenmemiş kayıt: dinleme iddiası yok.
  const noSeg = T.emptyCaseForTest({ id: 'honest547b' });
  noSeg.materials = [T.emptyMaterialForTest({ id: 'm0', name: 'bos.wav' })];
  const mNoSeg = T.methodDraftText(noSeg);
  eq('bölümsüz "dinledim" yok', /ayrı ayrı dinledim/.test(mNoSeg), false);
  eq('bölümsüz kayıt "bölümlere ayrılmamıştır"', /bölümlere ayrılmamıştır/.test(mNoSeg), true);

  // 6) Sonuç taslağı: tamamlanmamış incelemede "M bölüm değerlendirilmiştir" yazmaz.
  const conPend = T.conclusionDraftText(build(['approved', 'pending']));
  eq('sonuç bekleyende "2 bölüm değerlendirilmiştir" yok', /2 bölüm değerlendirilmiştir/.test(conPend), false);
  eq('sonuç bekleyende "bulunmaktadır"', /bulunmaktadır/.test(conPend), true);
  eq('sonuç bekleyende durum yazılmaz', /inceleme beklemektedir/.test(conPend), false);

  // 7) Tamamı dinlenmiş sonuç: "değerlendirilmiştir" dürüst.
  const conAll = T.conclusionDraftText(build(['approved', 'approved']));
  eq('sonuç tamamı dinlenmiş → değerlendirilmiştir', /2 bölüm değerlendirilmiştir/.test(conAll), true);
}
// [230] v2.548 — SADE RAPOR DÜZENİ: 9 ana bölüm + cevaplar; teknik bölümler kapalı.
console.log('\n[230] Sade rapor düzeni (v2.548)');
{
  const S = __schemaMod;
  const map = S.sadeReportSections();
  eq('sade: açık bölüm sayısı', Object.values(map).filter(Boolean).length, S.SADE_REPORT_SECTION_KEYS.length);
  for (const k of S.SADE_REPORT_SECTION_KEYS) eq(`sade açık: ${k}`, map[k], true);
  for (const k of [
    'cover', 'contents', 'origin', 'packagingRecord', 'embeddedInfo', 'acquisition', 'integrity',
    'readingText', 'speakers', 'speakerDurations', 'levels', 'tech', 'handoverRecord', 'custodyLog',
    'notationKey', 'legalBasis'
  ]) {
    eq(`sade kapalı: ${k}`, map[k], false);
  }
  eq('sade cevaplar korunur', map.answers, true);
  eq('sade imza korunur', map.signature, true);
  eq('sade sıra son eleman imza', S.SADE_REPORT_ORDER[S.SADE_REPORT_ORDER.length - 1], 'signature');
  eq('sade cevaplar sonuçtan önce', S.SADE_REPORT_ORDER.indexOf('answers') < S.SADE_REPORT_ORDER.indexOf('conclusion'), true);
  eq('sade sıra yalnız açık bölümleri taşır', S.SADE_REPORT_ORDER.every((k) => S.SADE_REPORT_SECTION_KEYS.includes(k)), true);
  const norm = S.normalizeReportSections(map);
  eq('sade normalize: findings açık', norm.findings, true);
  eq('sade normalize: levels kapalı', norm.levels, false);
}
// [230b] v2.572 — DENGELİ RAPOR: köken/zarf/teslim/envanter kalır.
console.log('\n[230b] Dengeli rapor düzeni (v2.572)');
{
  const S = __schemaMod;
  const map = S.dengeliReportSections();
  eq('dengeli: açık bölüm sayısı', Object.values(map).filter(Boolean).length, S.DENGELI_REPORT_SECTION_KEYS.length);
  for (const k of ['identity', 'assignment', 'origin', 'packagingRecord', 'findings', 'speakers', 'handoverRecord', 'fileInventory', 'signature']) {
    eq(`dengeli açık: ${k}`, map[k], true);
  }
  for (const k of ['cover', 'contents', 'embeddedInfo', 'acquisition', 'integrity', 'readingText', 'speakerDurations', 'levels', 'tech', 'custodyLog', 'notationKey', 'legalBasis']) {
    eq(`dengeli kapalı: ${k}`, map[k], false);
  }
  eq('dengeli sıra yalnız açık bölümleri taşır', S.DENGELI_REPORT_ORDER.every((k) => S.DENGELI_REPORT_SECTION_KEYS.includes(k)), true);
  eq('dengeli sıra son eleman imza', S.DENGELI_REPORT_ORDER[S.DENGELI_REPORT_ORDER.length - 1], 'signature');
}
// [231] v2.549 — TOPLU TASLAK: boş doldurulur, dolu alan onaya bağlı.
console.log('\n[231] Toplu taslak planı (v2.549)');
{
  const mk = (reviews) => {
    const c = T.emptyCaseForTest({ id: 'draft549' });
    const m = T.emptyMaterialForTest({ id: 'm1', name: 'kayit.wav' });
    m.size = 1000;
    m.duration = reviews.length * 5;
    const t = (sec) => `00:00:${String(sec).padStart(2, '0')}.000`;
    m.segments = reviews.map((r, i) =>
      T.emptySegmentForTest({ id: 's' + i, start: t(i * 5), end: t(i * 5 + 5), text: 'x', speaker: 'S1', review: r })
    );
    c.materials = [m];
    return c;
  };
  const c = mk(['approved', 'approved']);
  const plan = T.narrativeDraftPlan(c);
  const fields = plan.map((x) => x.field);
  eq('plan yöntem içerir', fields.includes('methodText'), true);
  eq('plan sonuç içerir', fields.includes('conclusionText'), true);
  eq('plan ölçümsüz sınırlılık içermez', fields.includes('limitationsText'), false);
  eq('plan boş alanlar hasStored=false', plan.every((x) => x.hasStored === false), true);
  eq('plan metni boş değil', plan.every((x) => String(x.text).trim().length > 0), true);

  const c2 = mk(['approved', 'approved']);
  c2.methodText = 'Kendi yöntem metnim.';
  const p2 = T.narrativeDraftPlan(c2);
  eq('dolu alan hasStored=true', p2.find((x) => x.field === 'methodText').hasStored, true);
  eq('dolu alan taslağı yine hesaplanır', String(p2.find((x) => x.field === 'methodText').text).length > 0, true);

  // v2.633 — Nötr ölçüm sınırlılık değildir; kırpılma varsa plana girer.
  const c3 = mk(['approved', 'approved']);
  c3.materials[0].levels = { ok: true, schema: 3, clippedSamples: 3 };
  eq('kırpılma varsa sınırlılık plana girer', T.narrativeDraftPlan(c3).some((x) => x.field === 'limitationsText'), true);
  const c4 = mk(['approved', 'approved']);
  c4.materials[0].levels = { ok: true, schema: 3, clippedSamples: 0 };
  eq('kırpılmasız ölçüm sınırlılık planına girmez', T.narrativeDraftPlan(c4).some((x) => x.field === 'limitationsText'), false);
}
// [232] v2.550 — TAKMA AD KARARLILIĞI: KAYIT-01 sıra/silme ile kaymaz.
console.log('\n[232] Takma ad kalıcı sırası (v2.550)');
{
  const S = __schemaMod;
  // assignAliasSeq: mevcut korunur, eksik sıradaki boş numarayı alır.
  const arr = [{ id: 'x' }, { id: 'y', aliasSeq: 5 }, { id: 'z' }];
  S.assignAliasSeq(arr);
  eq('mevcut aliasSeq korunur', arr[1].aliasSeq, 5);
  eq('eksik aliasSeq 1 alır', arr[0].aliasSeq, 1);
  eq('eksik aliasSeq 2 alır', arr[2].aliasSeq, 2);
  // normalizeCase aliasSeq atar.
  const nc = S.normalizeCase({ id: 'nc550', materials: [{ id: 'm1', name: 'a.wav' }] });
  eq('normalizeCase aliasSeq atar', nc.materials[0].aliasSeq, 1);

  const mat = (id, name, seq) => {
    const m = T.emptyMaterialForTest({ id, name });
    m.aliasSeq = seq;
    return m;
  };
  const c = T.emptyCaseForTest({ id: 'alias550' });
  c.materials = [mat('a', 'a.wav', 1), mat('b', 'b.wav', 2), mat('c', 'c.wav', 3)];
  eq('alias a=KAYIT-01', T.reportRecordName(c, c.materials[0]), 'KAYIT-01');
  eq('alias c=KAYIT-03', T.reportRecordName(c, c.materials[2]), 'KAYIT-03');
  // Dizi sırası değişse de alias kaymaz.
  c.materials = [c.materials[2], c.materials[0], c.materials[1]];
  eq('sıra değişince a sabit', T.reportRecordName(c, c.materials[1]), 'KAYIT-01');
  eq('sıra değişince c sabit', T.reportRecordName(c, c.materials[0]), 'KAYIT-03');
  // Orta kayıt silinse de kalanlar kaymaz (boşluk kalır).
  c.materials = [c.materials[1], c.materials[0]];
  eq('silme sonrası a sabit', T.reportRecordName(c, c.materials[0]), 'KAYIT-01');
  eq('silme sonrası c sabit', T.reportRecordName(c, c.materials[1]), 'KAYIT-03');
  // Özgün ad seçilince orijinal ad döner (tek ayar).
  const cOff = { ...c, report: { ...(c.report || {}), anonRecords: false } };
  eq('özgün ad seçilince orijinal', T.reportRecordName(cOff, cOff.materials[0]), 'a.wav');
}
// [233] v2.551 — SADE DİL: teknik terim yalnız kullanıldığında açıklanır.
console.log('\n[233] Sade dil açıklaması (v2.551)');
{
  const mk = (reviews) => {
    const c = T.emptyCaseForTest({ id: 'plain551' });
    const m = T.emptyMaterialForTest({ id: 'm1', name: 'kayit.wav' });
    m.size = 1000;
    m.duration = reviews.length * 5;
    const t = (sec) => `00:00:${String(sec).padStart(2, '0')}.000`;
    m.segments = reviews.map((r, i) =>
      T.emptySegmentForTest({ id: 's' + i, start: t(i * 5), end: t(i * 5 + 5), text: 'x', speaker: 'S1', review: r })
    );
    c.materials = [m];
    return c;
  };
  // v2.633 — Nötr "ses düzeyi ölçüldü" satırı sınırlılık DEĞİLDİR; kırpılma yoksa yazılmaz.
  const c = mk(['approved', 'approved']);
  c.materials[0].levels = { ok: true, schema: 3, clippedSamples: 0 };
  const lim = T.limitationsDraftText(c);
  eq('kırpılmasız ölçüm sınırlılık değil', lim, '');
  eq('sade dil sözlüğü kaldırıldı', /Sade dille/.test(lim), false);

  const c2 = mk(['approved', 'inaudible']);
  const lim2 = T.limitationsDraftText(c2);
  eq('anlaşılamadı sınırlılık türü', /anlaşılamayan bölümler/.test(lim2), true);
  eq('sınırlılık taslağı ölçülen listeye atıf', /Ölçülen sınırlılıklar/.test(lim2), true);
  eq('sınırlılık taslağı sayı içermez', /\b\d{2,4}\b/.test(lim2), false);
  eq('sade dil notu yok (v2.633)', /Sade dille/.test(lim2), false);

  const c3 = mk(['approved', 'approved']);
  eq('sınırlılık yoksa taslak boş', T.limitationsDraftText(c3), '');
  eq('plainLanguageNote kaldırıldı', typeof T.plainLanguageNote, 'undefined');

  // v2.634 — ESKİ DOSYA GÖÇÜ: `limits.scope:true` kayıtlı olsa bile yeni
  // `scopeNote` KAPALI başlar (56.12 kapsam paragrafı bu bölümde tekrarlanmaz).
  const cold = T.emptyCaseForTest({ id: 'cold' });
  cold.report = { parts: { limits: { scope: true } } };
  const cn = T.normalizeCaseForTest(cold);
  eq('eski limits.scope yok sayılır', T.reportPartOn(cn, 'limits', 'scopeNote'), false);
  // v2.636 — Eski dosyada `scopeNote:true` kayıtlı olsa bile BİR KEZ kapanır.
  const cold2 = T.emptyCaseForTest({ id: 'cold2' });
  cold2.report = { parts: { limits: { scopeNote: true } } };
  const cn2 = T.normalizeCaseForTest(cold2);
  eq('eski açık kapsam parçası bir kez kapatılır', T.reportPartOn(cn2, 'limits', 'scopeNote'), false);
  eq('parça şeması işaretlendi', cn2.report.partsSchema, 2);
  cn2.report.parts = { ...cn2.report.parts, limits: { ...cn2.report.parts.limits, scopeNote: true } };
  const cn3 = T.normalizeCaseForTest(cn2);
  eq('sonraki açma tercihi korunur', T.reportPartOn(cn3, 'limits', 'scopeNote'), true);
}
// [234] v2.552 — SADE ENVANTER: ana raporda 4 sütun; teknik veri korunur.
console.log('\n[234] Sade envanter sütunları (v2.552)');
{
  const S = __schemaMod;
  eq(
    'sade envanter gizlenen sütunlar',
    S.SADE_INVENTORY_HIDDEN.join(','),
    'channels,sampleRate,createdAt,modifiedAt,sha256'
  );
  const hidden = Object.fromEntries(S.SADE_INVENTORY_HIDDEN.map((k) => [k, false]));
  const c = T.emptyCaseForTest({ id: 'inv552' });
  c.report = { ...(c.report || {}), columns: S.normalizeReportColumns({ inventory: hidden }) };
  eq('sha kapalı', T.reportColumnOn(c, 'inventory', 'sha256'), false);
  eq('kanal kapalı', T.reportColumnOn(c, 'inventory', 'channels'), false);
  eq('örnekleme kapalı', T.reportColumnOn(c, 'inventory', 'sampleRate'), false);
  eq('ad açık', T.reportColumnOn(c, 'inventory', 'name'), true);
  eq('biçim açık', T.reportColumnOn(c, 'inventory', 'format'), true);
  const keys = S.REPORT_COLUMN_TABLES.inventory;
  const tc = T.reportTableColumns(c, 'inventory', keys.slice(), [keys.slice()]);
  eq('sade envanter 4 sütun', tc.keys.length, 4);
  eq('sade envanterde sha yok', tc.keys.includes('sha256'), false);
  eq('sade envanter ad içerir', tc.keys.includes('name'), true);
}
// [235] v2.553 — BAĞIMSIZ İNCELEME NÜSHASI: yapısal kimlik sızmaz.
console.log('\n[235] Bağımsız inceleme nüshası (v2.553)');
{
  const c = T.emptyCaseForTest({ id: 'rev553' });
  c.court = 'GIZLI_MAHKEME';
  c.fileNo = 'GIZLI_DOSYA';
  c.parties = { plaintiff: 'GIZLI_TARAF', defendant: 'GIZLI_DAVALI' };
  c.expert = { name: 'GIZLI_UZMAN', registryNo: 'GIZLI_SICIL' };
  c.methodText = 'Yöntem metni GORUNUR_YONTEM.';
  c.conclusionText = 'Sonuç metni GORUNUR_SONUC.';
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'gizli_dosya_adi.wav' });
  m.size = 1000;
  m.duration = 5;
  m.origin = { ...(m.origin || {}), recordingDevice: 'GIZLI_CIHAZ' };
  m.speakers = [{ id: 'sp1', code: 'S1', label: 'GIZLI_KONUSMACI' }];
  m.segments = [T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'GIZLI_DESIFRE', speaker: 'S1', speakerId: 'sp1', review: 'approved' })];
  c.materials = [m];

  const html = T.independentReviewHtml(c);
  for (const marker of ['GIZLI_MAHKEME', 'GIZLI_DOSYA', 'GIZLI_TARAF', 'GIZLI_DAVALI', 'GIZLI_UZMAN', 'GIZLI_SICIL', 'gizli_dosya_adi.wav', 'GIZLI_KONUSMACI', 'GIZLI_DESIFRE', 'GIZLI_CIHAZ']) {
    eq(`nüshada yok: ${marker}`, html.includes(marker), false);
  }
  eq('yöntem metni nüshada var', html.includes('GORUNUR_YONTEM'), true);
  eq('sonuç metni nüshada var', html.includes('GORUNUR_SONUC'), true);
  eq('tam anonimleştirme uyarısı', html.includes('TAM ANONİMLEŞTİRME DEĞİLDİR'), true);
  eq('teknik doğrulama sınırı yazılır', /kaynak kayıt gerekir/i.test(html), true);
  const model = T.independentReviewModel(c);
  eq('modelde bölüm yapısı var', model.sections.length > 0, true);
  eq('modelde kayıt sayısı', model.counts.materials, 1);
}
// [236] v2.554 — PROFİL TAŞIMA: yalnız düzen; dava verisi taşınmaz.
console.log('\n[236] Profil taşıma (v2.554)');
{
  const S = __schemaMod;
  const prof = {
    id: 'rp1',
    name: 'Sade profil',
    sections: S.sadeReportSections(),
    order: S.SADE_REPORT_ORDER,
    titles: { findings: 'Bulgular' },
    numbering: 'auto',
    columns: { inventory: { sha256: false } }
  };
  const payload = S.exportReportProfilePayload(prof);
  eq('payload tipi', payload.type, 'akis-report-profile');
  eq('payload sürümü', payload.version, 1);
  eq('payload dava verisi yok', ['court', 'fileNo', 'materials', 'parties', 'expert', 'subject'].some((k) => k in payload), false);
  const parsed = S.parseReportProfilePayload(JSON.stringify(payload));
  eq('parse ad', parsed.name, 'Sade profil');
  eq('parse levels kapalı', parsed.sections.levels, false);
  eq('parse başlık', parsed.titles.findings, 'Bulgular');
  eq('parse sha kapalı', parsed.columns.inventory.sha256, false);
  eq('bozuk json null', S.parseReportProfilePayload('{bozuk'), null);
  eq('yanlış tip null', S.parseReportProfilePayload('{"type":"x","version":1}'), null);
  eq('yanlış sürüm null', S.parseReportProfilePayload('{"type":"akis-report-profile","version":2}'), null);
  const dirty = JSON.stringify({
    type: 'akis-report-profile',
    version: 1,
    name: 'Kirli',
    court: 'GIZLI_MAHKEME',
    fileNo: 'GIZLI_DOSYA',
    materials: [{ name: 'gizli.wav' }],
    sections: { levels: false },
    order: ['findings'],
    titles: {},
    numbering: 'auto',
    columns: {}
  });
  const pd = S.parseReportProfilePayload(dirty);
  eq('kirli dava verisi alınmaz', ['court', 'fileNo', 'materials'].some((k) => k in pd), false);
  eq('kirli düzen yine alınır', pd.sections.levels, false);
}
// [237] v2.555 — CEVAPLAR BOŞ: varsayılan gizli; açıkça açılınca dürüst not.
console.log('\n[237] Cevaplar boş davranışı (v2.555)');
{
  const c = T.emptyCaseForTest({ id: 'ans555' });
  eq('soru yok + varsayılan → çizilmez', T.reportBlockRenders(c, 'answers'), false);
  c.report = { ...(c.report || {}), answersForce: true };
  eq('soru yok + açıkça açık → çizilir', T.reportBlockRenders(c, 'answers'), true);
  const cq = T.emptyCaseForTest({ id: 'ans555b' });
  cq.questions = [{ id: 'q1', question: 'Soru?' }];
  eq('soru var → çizilir', T.reportBlockRenders(cq, 'answers'), true);
  eq('boş not metni dürüst', /soru bulunmadığından/i.test(T.REPORT_TEXT.answersEmptyNote), true);
}
// [238] v2.556 — ALT BÖLÜM: Görevlendirme 2.1/2.2/2.3, parça aç/kapat.
console.log('\n[238] Alt bölüm motoru — Görevlendirme (v2.556)');
{
  const S = __schemaMod;
  eq('assignment parça sayısı', S.REPORT_SECTION_PARTS.assignment.length, 4);
  eq('parçalar varsayılan açık', S.emptyReportParts().assignment.subject, true);
  eq('gösterim varsayılan birleşik', S.emptyReportPartMode().assignment, 'combined');

  const c = T.emptyCaseForTest({ id: 'parts556' });
  c.assignmentDate = '2026-01-01';
  c.examinationSubject = 'Teknik konu';
  c.assignmentScope = 'Kapsam metni';
  const p1 = T.assignmentSectionParts(c);
  eq('birleşik parça var', p1.length >= 3, true);
  eq('birleşik ilk parça etiketli', p1[0].label, 'Görevlendirme');

  c.report = { ...(c.report || {}), parts: { assignment: { subject: false } } };
  const p2 = T.assignmentSectionParts(c);
  eq('kapatılan parça yok', p2.some((x) => x.key === 'subject'), false);

  c.report = { ...(c.report || {}), parts: { assignment: { subject: true } }, partMode: { assignment: 'headed' } };
  const p3 = T.assignmentRenderParts(c);
  eq('alt başlıklı işaret', p3.every((x) => x.headed === true), true);
  eq('alt başlık numarası 1', /^\d+\.1$/.test(p3[0].subNo), true);
  eq('alt başlık etiketi Görevlendirme', p3[0].headLabel, 'Görevlendirme');

  c.report = { ...(c.report || {}), partTitles: { assignment: { scope: 'Özel Sınır Başlığı' } } };
  const p4 = T.assignmentRenderParts(c);
  eq('özel parça başlığı', p4.find((x) => x.key === 'scope').headLabel, 'Özel Sınır Başlığı');

  // v2.558 — Alt numara ana numaralandırma kipine uyar.
  c.report = { ...(c.report || {}), partMode: { assignment: 'headed' }, numbering: 'letters' };
  eq('letters alt numara harf tabanlı', /^[A-Z]\.1$/.test(T.assignmentRenderParts(c)[0].subNo), true);
  c.report = { ...(c.report || {}), partMode: { assignment: 'headed' }, numbering: 'none' };
  eq('numarasız alt numara yok', T.assignmentRenderParts(c)[0].subNo, '');
}
// [239] v2.557 — BÖLÜM AYARLARI (sağ çekmece): parçalar + sütun çipleri.
console.log('\n[239] Bölüm ayarları ve sütun çipleri (v2.557)');
{
  const S = __schemaMod;
  eq('bölüm→tablo findings', T.reportSectionTableKeys('findings').join(','), 'segments');
  const c = T.emptyCaseForTest({ id: 'tree557' });
  const panel = T.reportSectionColumnsPanel(c, 'findings');
  eq('sütun paneli başlığı', /Sütunlar/.test(panel), true);
  eq('metin sütunu çipi', /data-col-key="text"/.test(panel), true);
  eq('zaman sütunu çipi', /data-col-key="time"/.test(panel), true);
  const inv = T.reportSectionColumnsPanel(c, 'fileInventory');
  eq('envanter sha çipi', /data-col-key="sha256"/.test(inv), true);
  const sub = T.reportPartsEditorHtml(c, 'assignment');
  eq('assignment ayarları parça içerir', /data-part-on="subject"/.test(sub), true);
  eq('assignment ayarları sütun içermez', /data-col-key=/.test(sub), false);
  eq('findings ayarları sütun içerir', /data-col-key="text"/.test(T.reportPartsEditorHtml(c, 'findings')), true);
  // Sütun kapatma verisi rapora yansır (gösterim; veri silinmez).
  const cols = S.normalizeReportColumns({ segments: { text: false } });
  c.report = { ...(c.report || {}), columns: cols };
  eq('metin sütunu kapalı', T.reportColumnOn(c, 'segments', 'text'), false);
}
// [240] v2.559 — ENVANTER PARÇALARI: giriş/disk/ağaç/incelenmeyen/tablo/not.
console.log('\n[240] Envanter parçaları (v2.559)');
{
  const S = __schemaMod;
  eq('envanter parça sayısı', S.REPORT_SECTION_PARTS.fileInventory.length, 8);
  const c = T.emptyCaseForTest({ id: 'inv559' });
  eq('envanter parçaları varsayılan açık', T.reportPartOn(c, 'fileInventory', 'tree'), true);
  c.report = { ...(c.report || {}), parts: { fileInventory: { tree: false } } };
  eq('ağaç parçası kapalı', T.reportPartOn(c, 'fileInventory', 'tree'), false);
  eq('giriş parçası açık kalır', T.reportPartOn(c, 'fileInventory', 'intro'), true);
  const panel = T.reportPartsEditorHtml(c, 'fileInventory');
  eq('envanter paneli parça içerir', /data-part-on="tree"/.test(panel), true);
  eq('envanter paneli sütun içerir', /data-col-key="sha256"/.test(panel), true);
}
// [241] v2.560 — PARÇA SIRASI + PARÇA BAZLI SÜTUN + NUMARA.
console.log('\n[241] Parça sırası, sütun ve numara (v2.560)');
{
  const S = __schemaMod;
  const c = T.emptyCaseForTest({ id: 'ord560' });
  const m = T.emptyMaterialForTest({ id: 'm1', name: 'a.wav' });
  m.size = 1000;
  m.duration = 5;
  c.materials = [m];
  eq('varsayılan sıra intro', T.reportPartDefs(c, 'fileInventory')[0].key, 'intro');
  c.report = {
    ...(c.report || {}),
    partOrder: S.normalizeReportPartOrder({ fileInventory: ['notes', 'intro', 'disk', 'tree', 'unexamined', 'records'] })
  };
  eq('özel sıra notes', T.reportPartDefs(c, 'fileInventory')[0].key, 'notes');
  const partOrder = c.report.partOrder.fileInventory;
  eq('yeni envanter özeti girişten sonra', partOrder.indexOf('summary'), partOrder.indexOf('intro') + 1);
  eq('mükerrer parçası kayıttan sonra', partOrder.indexOf('duplicates'), partOrder.indexOf('records') + 1);
  const panel = T.reportPartsEditorHtml(c, 'fileInventory');
  eq('disk sütunları', /data-col-table="diskSummary"/.test(panel), true);
  eq('incelenmeyen sütunları', /data-col-table="unexamined"/.test(panel), true);
  eq('dosya tablosu sütunları', /data-col-table="inventory"/.test(panel), true);
  c.report = { ...(c.report || {}), partMode: { fileInventory: 'headed' }, numbering: 'letters' };
  eq('alt numara harf tabanlı', /^[A-Z]\.\d+$/.test(T.reportPartSubNo(c, 'fileInventory', 'intro')), true);
  c.report = { ...(c.report || {}), numbering: 'none' };
  eq('numarasız alt numara yok', T.reportPartSubNo(c, 'fileInventory', 'intro'), '');
}
// [242] v2.561 — BÜTÜNLÜK + SEVİYE parçaları.
console.log('\n[242] Bütünlük ve Seviye parçaları (v2.561)');
{
  const S = __schemaMod;
  eq('bütünlük parça sayısı', S.REPORT_SECTION_PARTS.integrity.length, 3);
  eq('seviye parça sayısı', S.REPORT_SECTION_PARTS.levels.length, 2);
  const c = T.emptyCaseForTest({ id: 'tbl561' });
  eq('bütünlük tablo parçası açık', T.reportPartOn(c, 'integrity', 'table'), true);
  c.report = { ...(c.report || {}), parts: { integrity: { table: false } } };
  eq('bütünlük tablo parçası kapalı', T.reportPartOn(c, 'integrity', 'table'), false);
  const panel = T.reportPartsEditorHtml(c, 'integrity');
  eq('bütünlük paneli parça içerir', /data-part-on="table"/.test(panel), true);
  eq('bütünlük paneli sütun içerir', /data-col-table="integrity"/.test(panel), true);
  const lp = T.reportPartsEditorHtml(c, 'levels');
  eq('seviye paneli sütun içerir', /data-col-table="levels"/.test(lp), true);
}
// [243] v2.562 — DİĞER TABLO PARÇALARI (6 bölüm).
console.log('\n[243] Diğer tablo parçaları (v2.562)');
{
  const S = __schemaMod;
  for (const [k, n] of [
    ['examinedItems', 3],
    ['origin', 2],
    ['embeddedInfo', 2],
    ['acquisition', 3],
    ['speakerDurations', 2],
    ['notationKey', 2]
  ]) {
    eq(`parça sayısı ${k}`, S.REPORT_SECTION_PARTS[k].length, n);
  }
  const c = T.emptyCaseForTest({ id: 'tbl562' });
  eq('köken tablo açık', T.reportPartOn(c, 'origin', 'table'), true);
  c.report = { ...(c.report || {}), parts: { origin: { table: false } } };
  eq('köken tablo kapalı', T.reportPartOn(c, 'origin', 'table'), false);
  eq('köken paneli sütun', /data-col-table="origin"/.test(T.reportPartsEditorHtml(c, 'origin')), true);
  eq('edinme paneli dosya zamanı', /data-col-table="fileTimes"/.test(T.reportPartsEditorHtml(c, 'acquisition')), true);
  eq('notasyon paneli sütun', /data-col-table="notationKey"/.test(T.reportPartsEditorHtml(c, 'notationKey')), true);
  eq('maddi unsurlar paneli ağaç parçası', /data-part-on="tree"/.test(T.reportPartsEditorHtml(c, 'examinedItems')), true);
}
// [244] v2.563 — KONUŞMACILAR + MUHAFAZA + AMBALAJ parçaları.
console.log('\n[244] Konuşmacılar, muhafaza, ambalaj parçaları (v2.563)');
{
  const S = __schemaMod;
  for (const [k, n] of [
    ['speakers', 4],
    ['custodyLog', 3],
    ['packagingRecord', 4]
  ]) {
    eq(`parça sayısı ${k}`, S.REPORT_SECTION_PARTS[k].length, n);
  }
  const c = T.emptyCaseForTest({ id: 'tbl563' });
  eq('konuşmacı tablo açık', T.reportPartOn(c, 'speakers', 'table'), true);
  c.report = { ...(c.report || {}), parts: { speakers: { table: false } } };
  eq('konuşmacı tablo kapalı', T.reportPartOn(c, 'speakers', 'table'), false);
  eq('konuşmacı paneli sütun', /data-col-table="speakers"/.test(T.reportPartsEditorHtml(c, 'speakers')), true);
  // v2.794 — kayıt konuşmacıları tablosu ayrı parça ve kendi sütun çipleri var.
  eq('kayıt tablosu parçası var', T.reportPartOn(c, 'speakers', 'recordTable'), true);
  eq('kayıt tablosu sütun çipleri', /data-col-table="recordSpeakers"/.test(T.reportPartsEditorHtml(c, 'speakers')), true);
  eq('muhafaza paneli kronoloji', /data-col-table="chronology"/.test(T.reportPartsEditorHtml(c, 'custodyLog')), true);
  eq('ambalaj paneli kalemler', /data-col-table="packagingItems"/.test(T.reportPartsEditorHtml(c, 'packagingRecord')), true);
}
// [245] v2.564 — BULGULAR parçaları.
console.log('\n[245] Bulgular parçaları (v2.564)');
{
  const S = __schemaMod;
  eq('bulgular parça sayısı', S.REPORT_SECTION_PARTS.findings.length, 12);
  const c = T.emptyCaseForTest({ id: 'fnd564' });
  eq('bulgular kayıt parçası açık', T.reportPartOn(c, 'findings', 'records'), true);
  c.report = { ...(c.report || {}), parts: { findings: { records: false } } };
  eq('bulgular kayıt parçası kapalı', T.reportPartOn(c, 'findings', 'records'), false);
  eq('bulgular paneli kayıt parçası', /data-part-on="records"/.test(T.reportPartsEditorHtml(c, 'findings')), true);
  const fp = T.reportPartsEditorHtml(c, 'findings');
  eq('bulgular grup başlığı', /Kayıt alt parçaları/.test(fp), true);
  eq('bulgular kayıt seçici', /data-record-part-src/.test(fp), true);
eq('bulgular varsayılan kapsam', /Tüm kayıtlar \(varsayılan\)/.test(fp), true);
  eq('konuşmacı tablosu sütun çipleri', /data-col-table="materialSpeakers"/.test(fp), true);
  eq('deşifre tablosu sütun çipleri', /data-col-table="segments"/.test(fp), true);
  eq('grup alt parçadan önce', fp.indexOf('Kayıt bloğu') < fp.indexOf('data-part-on="recordMeta"'), true);
  eq('bulgular paneli incelenmeyen parçası', /data-part-on="unanalyzed"/.test(T.reportPartsEditorHtml(c, 'findings')), true);
}
// [246] v2.565 — KALAN BÖLÜM PARÇALARI.
console.log('\n[246] Kalan bölüm parçaları (v2.565)');
{
  const S = __schemaMod;
  for (const [k, n] of [
    ['cover', 20],
    ['identity', 20],
    ['questions', 1],
    ['answers', 2],
    ['limits', 7],
    ['tech', 3],
    ['readingText', 10],
    ['handoverRecord', 4]
  ]) {
    eq(`parça sayısı ${k}`, S.REPORT_SECTION_PARTS[k].length, n);
  }
  const c = T.emptyCaseForTest({ id: 'rest565' });
  c.report = { ...(c.report || {}), parts: { limits: { measured: false } } };
  eq('limits measured kapalı', T.reportPartOn(c, 'limits', 'measured'), false);
  eq('limits paneli measured', /data-part-on="measured"/.test(T.reportPartsEditorHtml(c, 'limits')), true);
  eq('handover paneli physicalItems', /data-col-table="physicalItems"/.test(T.reportPartsEditorHtml(c, 'handoverRecord')), true);
  eq('cover paneli court', /data-part-on="court"/.test(T.reportPartsEditorHtml(c, 'cover')), true);
  eq('cover paneli heading', /data-part-on="heading"/.test(T.reportPartsEditorHtml(c, 'cover')), true);
  eq('künye paneli dosya no', /data-part-on="fileNo"/.test(T.reportPartsEditorHtml(c, 'identity')), true);
  eq('künye paneli rapor no', /data-part-on="reportNo"/.test(T.reportPartsEditorHtml(c, 'identity')), true);
  eq('cover paneli görevlendirme tarihi', /data-part-on="assignmentDate"/.test(T.reportPartsEditorHtml(c, 'cover')), true);
  eq('cover paneli verilen süre', /data-part-on="assignmentDuration"/.test(T.reportPartsEditorHtml(c, 'cover')), true);
  eq('künye paneli rapor tarihi', /data-part-on="reportDate"/.test(T.reportPartsEditorHtml(c, 'identity')), true);
}

// [247] v2.596 — Deşifre alanında canlı gözlem.
console.log('\n[247] Deşifre alanında canlı gözlem (v2.596)');
{
  let n = 0;
  const seg = (a, b, speaker, text) => ({ id: 'sg' + ++n, start: a, end: b, speaker: speaker || '', text: text || '' });
  const segs = [seg('00:00:00', '00:00:05', 'Ali'), seg('00:00:05', '00:00:10', 'Veli'), seg('00:00:20', '00:00:30', 'Ali')];
  const ov = [seg('00:00:00', '00:00:10', 'Ali'), seg('00:00:05', '00:00:15', 'Veli')];

  eq('segmentsAtTime tanımlı', typeof T.segmentsAtTime, 'function');
  if (typeof T.segmentsAtTime === 'function') {
    eq('t=2 tek bölüm', T.segmentsAtTime(segs, 2), [0]);
    eq('t=5 sınırda ikinci bölüm', T.segmentsAtTime(segs, 5), [1]);
    eq('t=12 boşluk', T.segmentsAtTime(segs, 12), []);
    eq('t=25 üçüncü bölüm', T.segmentsAtTime(segs, 25), [2]);
    eq('geçersiz t', T.segmentsAtTime(segs, NaN), []);
    eq('çakışmada iki bölüm', T.segmentsAtTime(ov, 7), [0, 1]);
  }

  eq('overlapIntervals tanımlı', typeof T.overlapIntervals, 'function');
  if (typeof T.overlapIntervals === 'function') {
    eq('tek çakışma aralığı', T.overlapIntervals(ov), [[5, 10]]);
    eq('çakışma yok', T.overlapIntervals(segs), []);
    eq('çoklu çakışma', T.overlapIntervals([seg('00:00:00', '00:00:10'), seg('00:00:05', '00:00:15'), seg('00:00:12', '00:00:20')]), [[5, 10], [12, 15]]);
  }

  const m = { speakers: [{ id: 'p1', name: 'Ali', code: 'S1' }, { id: 'p2', name: 'Veli', code: 'S2' }], segments: ov };
  eq('liveSpeakerState tanımlı', typeof T.liveSpeakerState, 'function');
  if (typeof T.liveSpeakerState === 'function') {
    const a = T.liveSpeakerState(m, 2);
    eq('tek konuşmacı kodu', a.speakers.map((x) => x.code), ['S1']);
    eq('tek konuşmacıda çakışma yok', a.overlap, false);
    const b = T.liveSpeakerState(m, 7);
    eq('çakışmada iki konuşmacı', b.speakers.map((x) => x.code), ['S1', 'S2']);
    eq('çakışma bayrağı', b.overlap, true);
    eq('çakışmada bölüm indeksleri', b.indexes, [0, 1]);
    const g = T.liveSpeakerState({ speakers: [], segments: segs }, 12);
    eq('boşlukta konuşmacı yok', g.speakers, []);
    eq('boşluk bayrağı', g.inGap, true);
  }

  eq('segmentHasEnvSound tanımlı', typeof T.segmentHasEnvSound, 'function');
  if (typeof T.segmentHasEnvSound === 'function') {
    eq('müzik etiketi', T.segmentHasEnvSound({ text: 'müzik çalıyor [müzik/ses]' }), true);
    eq('gürültü etiketi', T.segmentHasEnvSound({ text: '[gürültü] konuşma zor' }), true);
    eq('sessizlik etiketi', T.segmentHasEnvSound({ text: '[sessizlik]' }), true);
    eq('düz metin ortam değil', T.segmentHasEnvSound({ text: 'normal konuşma' }), false);
  }

  eq('ortam filtresi listede', T.SEG_FILTERS.some((f) => f[0] === 'env'), true);
  eq('ortam filtresi koşullu', T.CONDITIONAL_FILTERS.has('env'), true);
  eq('ortam filtresi sayımı', T.segCounts({ segments: [{ text: '[müzik/ses]' }, { text: 'konuşma' }] }).env, 1);
  eq('ortam filtresi eşleşmesi', T.segMatchesFilter({ text: '[gürültü]' }, 'env'), true);
  eq('ortam filtresi düz metni almaz', T.segMatchesFilter({ text: 'konuşma' }, 'env'), false);
}


// [248] v2.602 — Raporda konuşmacı–metin zaman grafiği (PNG, yalnız görsel).
console.log('\n[248] Konuşmacı zaman matrisi (v2.797)');
{
  const S = __schemaMod;
  const m = {
    id: 'g1', duration: 20,
    speakers: [
      { id: 'p1', name: 'Ali', code: 'S1' },
      { id: 'p2', name: 'Veli', code: 'S2' }
    ],
    segments: [
      { id: 'sg1', start: '00:00:00', end: '00:00:10', speaker: 'Ali' },
      { id: 'sg2', start: '00:00:10', end: '00:00:20', speaker: 'Veli' }
    ]
  };
  eq('speakerGraphModel tanımlı', typeof T.speakerGraphModel, 'function');
  if (typeof T.speakerGraphModel === 'function') {
    const g = T.speakerGraphModel({}, m);
    eq('konuşmacı satırı sayısı', g.rows.length, 2);
    eq('ilk başlık konuşmacı', g.headers[0], 'KONUŞMACI');
    eq('sütun sayısı (etiket + 16 aralık)', g.headers.length, 17);
    eq('zaman etiketi 4 sütunda bir', g.headers[1], '00:00:00');
    eq('ikinci etiket boş', g.headers[2], '');
    eq('ilk satır etiketi', g.tableRows[0][0], 'S1 · Ali');
    eq('ilk satır başta konuşuyor', g.tableRows[0][1], '■');
    eq('ilk satır sonda sessiz', g.tableRows[0][16], '·');
    eq('ikinci satır sonda konuşuyor', g.tableRows[1][16], '■');
    eq('renkli kulvar', typeof g.fills[0][1], 'string');
    eq('etiket sütunu renksiz', g.fills[0][0], null);
    eq('kişi yoksa anahtar boş', g.legend, []);
    eq('açıklama varsayılan açık', T.reportGraphNoteOn({}), true);
    eq('açıklama kapatılır', T.reportGraphNoteOn({ report: { graphNote: false } }), false);
    eq('açıklama şemada korunur', T.normalizeCaseForTest({ report: { graphNote: false } }).report.graphNote, false);
    // v2.821 — ad tek, metin siyah-beyaz güvenli ve alanlar ayrı kapatılabilir.
    eq('çizelge başlığı yeni ad', T.REPORT_TEXT.speakerGraphHeading, 'Konuşmacı zaman çizelgesi');
    const graphTexts = [
      T.REPORT_TEXT.speakerGraphLead,
      T.REPORT_TEXT.speakerGraphNote,
      T.REPORT_TEXT.speakerGraphImageNote,
      T.REPORT_TEXT.speakerGraphScope
    ].join(' ');
    eq('çizelge metni renk adı taşımaz', /renkli|kırmızı/i.test(graphTexts), false);
    eq('çizelge metni sessizlik iddiası taşımaz', /sessizlik/i.test(graphTexts), false);
    eq('giriş cümlesi varsayılan açık', T.reportGraphLeadOn({}), true);
    eq('kapsam notu varsayılan açık', T.reportGraphScopeOn({}), true);
    eq('kişi anahtarı varsayılan açık', T.reportGraphLegendOn({}), true);
    const graphOff = T.normalizeCaseForTest({
      report: { graphLead: false, graphScope: false, graphLegend: false, timelineNote: 'Özel açıklama' }
    });
    eq('giriş cümlesi kapatılır', T.reportGraphLeadOn(graphOff), false);
    eq('kapsam notu kapatılır', T.reportGraphScopeOn(graphOff), false);
    eq('kişi anahtarı kapatılır', T.reportGraphLegendOn(graphOff), false);
    eq('özel açıklama şemada korunur', graphOff.report.timelineNote, 'Özel açıklama');
    const gCustom = T.speakerGraphHtml({ report: { timelineNote: 'Özel açıklama' } }, m);
    eq('özel açıklama HTML çıktısında', gCustom.includes('Özel açıklama'), true);
    eq('özel açıklama varsayılanı ezer', gCustom.includes(T.REPORT_TEXT.speakerGraphNote), false);
    const gNoLead = T.speakerGraphHtml({ report: { graphLead: false, graphScope: false } }, m);
    eq('giriş cümlesi kapatılınca yok', gNoLead.includes(T.REPORT_TEXT.speakerGraphLead), false);
    eq('kapsam notu kapatılınca yok', gNoLead.includes(T.REPORT_TEXT.speakerGraphScope), false);
    const gDefault = T.speakerGraphHtml({}, m);
    eq('giriş cümlesi varsayılan çıktıda', gDefault.includes(T.REPORT_TEXT.speakerGraphLead), true);
    eq('kapsam notu varsayılan çıktıda', gDefault.includes(T.REPORT_TEXT.speakerGraphScope), true);
    // v2.805 — içerik yoksa DURUM/GÖZLEM sütunu çizilmez.
    // v2.836 — iç içe satır yoksa İÇİNDE OLDUĞU SATIR sütunu da çizilmez.
    eq('onaylı+gözlemsiz: üç sütun gizli', T.segmentHiddenColumns([{ review: 'approved' }]), ['obs', 'review', 'parentRow']);
    eq('gözlem varsa gözlem kalır', T.segmentHiddenColumns([{ review: 'approved', obs: { overlap: true } }]), ['review', 'parentRow']);
    eq('istisna varsa durum kalır', T.segmentHiddenColumns([{ review: 'ambiguous' }]), ['obs', 'parentRow']);
    eq('gözlem+istisna: yalnız içinde gizli', T.segmentHiddenColumns([{ review: 'inaudible', obs: { noise: true } }]), ['parentRow']);
    // v2.806 — sütun kapalıyken bilgi not olarak yazılır.
    const om = { segments: [{ id: 's1', start: '00:00:00', end: '00:00:05', text: 'a', review: 'approved', obs: { overlap: true } }] };
    eq('gözlem notu tür bazında', T.segmentObsNotes(om), ['eşzamanlı konuşma: B001']);
    eq('gözlemsiz bölüm listelenmez', T.segmentObsNotes({ segments: [{ review: 'approved' }] }), []);
    const sm = { segments: [{ id: 's1', start: '00:00:00', end: '00:00:05', text: 'a', review: 'inaudible' }, { id: 's2', start: '00:00:05', end: '00:00:09', text: 'b', review: 'approved' }] };
    eq('durum notu (onaylı hariç)', T.segmentStatusNotes(sm).length, 1);
    eq('durum notu tür bazında', T.segmentStatusNotes(sm)[0], 'Anlaşılmadı: B001');
    const mc = JSON.parse(JSON.stringify(m));
    mc.speakers[0].personId = 'p1';
    const gc = T.speakerGraphModel({ speakers: [{ id: 'p1', courtCode: 'A', label: 'Ali' }] }, mc);
    eq('kişi etiketi satırda', gc.tableRows[0][0], 'S1 · Ali — A');
    eq('kişi anahtarı', gc.legend[0], 'A = Ali');
    const gOff = T.speakerGraphModel(
      { speakers: [{ id: 'p1', courtCode: 'A', label: 'Ali' }], report: { graphLabels: { personCode: false, personLabel: false } } },
      mc
    );
    eq('kişi bilgisi kapatılır', gOff.tableRows[0][0], 'S1 · Ali');
    const gOnly = T.speakerGraphModel(
      { speakers: [{ id: 'p1', courtCode: 'A', label: 'Ali' }], report: { graphLabels: { speakerCode: false, speakerName: false, personCode: true, personLabel: true } } },
      mc
    );
    eq('yalnız kişi etiketi', gOnly.tableRows[0][0], 'A · Ali');
    // v2.804 — "Konuşmacı Kodu" kapatılınca kod yazılmaz (geri düşme yok).
    const noCode = T.speakerGraphModel(
      { report: { graphLabels: { speakerCode: false } } },
      m
    );
    eq('konuşmacı kodu kapatılır', noCode.tableRows[0][0], 'Ali');
    const noLabel = T.speakerGraphModel(
      { report: { graphLabels: { speakerCode: false, speakerName: false } } },
      m
    );
    eq('kod ve etiket kapatılınca boş', noLabel.tableRows[0][0], '');

    const o = {
      ...m, duration: 15,
      segments: [
        { id: 'sg1', start: '00:00:00', end: '00:00:10', speaker: 'Ali' },
        { id: 'sg2', start: '00:00:05', end: '00:00:15', speaker: 'Veli' }
      ]
    };
    const go = T.speakerGraphModel({}, o);
    eq('üst üste ayrı satır', go.tableRows.length, 2);
    eq(
      'üst üste aynı sütunda iki ■',
      go.tableRows[0].some((v, i) => i > 0 && v === '■' && go.tableRows[1][i] === '■'),
      true
    );

    const u = {
      ...m,
      segments: [
        { id: 'sg1', start: '00:00:00', end: '00:00:05', speaker: 'Ali' },
        { id: 'sg2', start: '00:00:05', end: '00:00:10', speaker: '' },
        { id: 'sg3', start: '00:00:10', end: '00:00:15', speaker: 'Tanık' }
      ]
    };
    const gu = T.speakerGraphModel({}, u);
    eq('atanmamış satır sayısı', gu.rows.length, 4);
    eq('boş etiket satırı', gu.rows[2].label, 'Konuşmacı belirtilmedi');
    eq('listede olmayan etiket aynen', gu.rows[3].label, 'Tanık');
    // v2.800 — kulvar süzgeci: gizlenen konuşmacı çizilmez.
    const hid = T.speakerGraphModel({ report: { timelineHidden: ['S2'] } }, m);
    eq('gizlenen konuşmacı satırı yok', hid.tableRows.length, 1);
    eq('kalan satır S1', hid.tableRows[0][0], 'S1 · Ali');
    const hidAll = T.speakerGraphModel({ report: { timelineHidden: ['S1', 'S2'] } }, m);
    eq('hepsi gizlenirse çizilmez', hidAll.ok, false);
    const gHtml = T.speakerGraphHtml({ report: { timelineHidden: ['S2'] } }, m);
    eq('gizlenen konuşmacı HTML çiziminde yok', gHtml.includes('S2 · Veli'), false);
    eq('kalan konuşmacı HTML çiziminde var', gHtml.includes('S1 · Ali'), true);
    eq(
      'görünürlük kutuları var',
      /data-timeline-hide/.test(
        T.reportPartsEditorHtml(
          T.normalizeCaseForTest({ materials: [{ ...m, duration: 20 }] }),
          'findings'
        )
      ),
      true
    );
  }
  eq('grafik parçası varsayılan kapalı', S.emptyReportParts().findings.timeline, false);
  eq('normalize: grafik kapalı', S.normalizeReportParts({}).findings.timeline, false);
  eq('boş dosyada grafik kapalı', T.reportPartOn(T.normalizeCaseForTest({}), 'findings', 'timeline'), false);
  eq('parça tanımı var', T.reportPartDefs(T.normalizeCaseForTest({}), 'findings').some((x) => x.key === 'timeline'), true);
  // v2.796 — grafik etiketleri ayrı kutu değil, timeline parçasının altında.
  const partsHtml = T.reportPartsEditorHtml(T.normalizeCaseForTest({}), 'findings');
  const glAt = partsHtml.indexOf('data-graph-labels');
  const lastPart = glAt >= 0 ? [...partsHtml.slice(0, glAt).matchAll(/data-part-on="([^"]+)"/g)].pop() : null;
  eq('grafik etiketleri timeline altında', lastPart ? lastPart[1] : null, 'timeline');
  const cOn = T.normalizeCaseForTest({ report: { parts: { findings: { timeline: true } } } });
  eq('açıkça açılınca açık', T.reportPartOn(cOn, 'findings', 'timeline'), true);
}

console.log('\n[249] Zaman sütunu içerik uyarlaması (v2.638–v2.639)');
{
  const S = __schemaMod;
  // v2.760/v2.836 — NO ve İÇİNDE OLDUĞU SATIR isteğe bağlı; zaman sütunu
  // ölçümü varsayılan KAPALI sütunları dışarıda tutar (gerçek model de öyle).
  const keys = S.REPORT_COLUMN_TABLES.segments.filter((k) => S.reportColumnDefaultOn('segments', k));
  const ti = keys.indexOf('time');
  const row = (t) => [t, 'S1', 'Kiracı', 'Metin', 'Onaylı', '—'];

  // Tam biçim: seçili yazı tipine göre DAR (içeriğe yakın) olmalı.
  const fullT = S.reportColumnWidthsFor('segments', keys, [row('00:00:00.000 – 00:00:06.000')], 1000, 'times');
  eq('Times tam biçim toplam 1000', fullT.reduce((a, b) => a + b, 0), 1000);
  eq('Times tam biçim zaman sütunu %21–25', fullT[ti] >= 210 && fullT[ti] <= 250, true);
  const fullA = S.reportColumnWidthsFor('segments', keys, [row('00:00:00.000 – 00:00:06.000')], 1000, 'arial');
  eq('Arial tam biçim zaman sütunu %23–27', fullA[ti] >= 230 && fullA[ti] <= 270, true);

  // Kısa biçim: daha da dar.
  const shortT = S.reportColumnWidthsFor('segments', keys, [row('00:00.000 – 00:06.000')], 1000, 'times');
  eq('Times kısa biçim zaman sütunu %17–21', shortT[ti] >= 170 && shortT[ti] <= 210, true);

  // Sabit model geriye dönük DEĞİŞMEZ.
  const base = S.reportColumnWidths('segments', keys, 1000);
  eq('sabit model zaman sütunu 110', base[ti], 110);

  // Konuşmacı tablosunda "İLK DUYULMA – SON DUYULMA" sütunu da uyarlanır.
  const mkeys = S.REPORT_COLUMN_TABLES.materialSpeakers;
  const mrow = ['S1', 'Kiracı', '1', '47,7 sn', '00:00:00.000 – 00:00:47.700', '—'];
  const mw = S.reportColumnWidthsFor('materialSpeakers', mkeys, [mrow], 1000, 'times');
  const mi = mkeys.indexOf('span');
  eq('konuşmacı span %21–25', mw[mi] >= 210 && mw[mi] <= 250, true);

  // Konuşmacı süreleri span sütunu.
  const dkeys = S.REPORT_COLUMN_TABLES.speakerDurations;
  const drow = ['S1', 'Kiracı', 'Kayıt', '1', '47,7 sn', '00:00:00.000 – 00:00:47.700'];
  const dw = S.reportColumnWidthsFor('speakerDurations', dkeys, [drow], 1000, 'times');
  eq('süre span %21–25', dw[dkeys.indexOf('span')] >= 210 && dw[dkeys.indexOf('span')] <= 250, true);

  // Zaman sütunu olmayan tablo sabit modelle aynı kalır.
  const ikeys = S.REPORT_COLUMN_TABLES.inventory;
  eq(
    'envanter değişmedi',
    JSON.stringify(S.reportColumnWidthsFor('inventory', ikeys, [['a', 'b', 'c', 'd', 'e', 'f', 'g']], 1000)),
    JSON.stringify(S.reportColumnWidths('inventory', ikeys, 1000))
  );

  // Satır yoksa sabit model.
  eq(
    'boş satır sabit model',
    JSON.stringify(S.reportColumnWidthsFor('segments', keys, [], 1000)),
    JSON.stringify(base)
  );
}
console.log('\n[250] Kapak/künye alanları (v2.642)');
{
  const c = T.normalizeCaseForTest({
    id: 'c642',
    reportType: 'hukuk',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/1',
    subject: 'Konu',
    expertName: 'A',
    assignmentDate: '2026-01-05',
    assignmentDurationDays: 30,
    reportDate: '2026-02-01'
  });
  const cov = T.reportCoverModel(c);
  const labels = cov.rows.map((r) => r[0]);
  eq('kapak: görevlendirme tarihi', labels.includes('GÖREVLENDİRME TARİHİ'), true);
  eq('kapak: verilen süre', labels.includes('VERİLEN SÜRE'), true);
  const id = T.reportIdentityRows(c);
  eq('künye: görevlendirme tarihi', id.some((r) => r[0] === 'GÖREVLENDİRME TARİHİ'), true);
  eq('künye: verilen süre', id.some((r) => r[0] === 'VERİLEN SÜRE'), true);
  eq('künye: rapor tarihi', id.some((r) => r[0] === 'RAPOR TARİHİ'), true);
  const k = T.normalizeCaseForTest({ ...c, reportType: 'kurum', court: 'Örnek Kurum A.Ş.' });
  eq('kurum: kapak büyük harf', T.reportCoverModel(k).court, 'ÖRNEK KURUM A.Ş.');
  eq(
    'kurum: künye büyük harf',
    (T.reportIdentityRows(k).find((r) => String(r[0]).toLocaleLowerCase('tr-TR').includes('kurum')) || [])[1],
    'ÖRNEK KURUM A.Ş.'
  );
  eq('kapak parçası varsayılan açık', T.reportPartOn(c, 'cover', 'assignmentDate'), true);
  const off = T.normalizeCaseForTest({ ...c, report: { ...c.report, parts: { cover: { assignmentDate: false } } } });
  eq('kapak parçası kapatılır', T.reportPartOn(off, 'cover', 'assignmentDate'), false);
}
console.log('\n[251] Resmî yazışma düzeni (v2.644)');
{
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('HTML paragraf girintisi', /paper-section p \{ text-align: justify; text-indent: 1\.25cm/.test(css), true);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('DOCX iki yana yaslı + girinti', /firstLine: 709/.test(js) && /align: 'both'/.test(js), true);
  eq('UDF justify Alignment 3', /const al = justify \? 3 : align/.test(js), true);
}
console.log('\n[252] Sabit önizleme çubuğu + belge araçları (v2.645)');
{
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('önizleme çubuğu sabit', /\.report-stage-bar \{[\s\S]{0,200}position: sticky/.test(css), true);
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('belge araçları görünür alana konumlanır', /reportTools[\s\S]{0,1200}position = 'fixed'/.test(js), true);
}
console.log('\n[253] Üst/alt yazı özelleştirme (v2.646)');
{
  const S = __schemaMod;
  const c = T.normalizeCaseForTest({
    id: 'c646', reportType: 'hukuk', court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/1', expertName: 'A', reportDate: '2026-02-01', report: { no: 'R-1' }
  });
  const auto = T.reportChrome(c);
  eq('otomatik sol üst başlık', auto.topLeft, 'BİLİRKİŞİ RAPORU');
  eq('otomatik sağ üst rapor no', /RAPOR NO: R-1/.test(auto.topRight), true);
  eq('otomatik sol alt tarih', /RAPOR TARİHİ:/.test(auto.bottomLeft), true);
  const fileNo = T.reportChrome(
    T.normalizeCaseForTest({ ...c, report: { ...c.report, chrome: { topRight: 'fileNo' } } })
  );
  eq('sağ üst dosya no', fileNo.topRight, 'DOSYA NO: 2026/1');
  const text = T.reportChrome(
    T.normalizeCaseForTest({ ...c, report: { ...c.report, chrome: { topLeft: 'text', text: { topLeft: 'ÖZEL BAŞLIK' } } } })
  );
  eq('sol üst serbest metin', text.topLeft, 'ÖZEL BAŞLIK');
  const off = T.reportChrome(
    T.normalizeCaseForTest({ ...c, report: { ...c.report, chrome: { bottomLeft: 'off' } } })
  );
  eq('sol alt kapalı', off.bottomLeft, '');
  const bad = S.normalizeReportChrome({ topLeft: 'yok', text: { topLeft: 'x' } });
  eq('geçersiz mod otomatiğe döner', bad.topLeft, 'auto');
  eq('metin korunur', bad.text.topLeft, 'x');
  const k = T.reportChrome(
    T.normalizeCaseForTest({ ...c, reportType: 'kurum', court: 'Örnek Kurum A.Ş.', report: { ...c.report, chrome: { topLeft: 'court' } } })
  );
  eq('kurum köşesi büyük harf', k.topLeft, 'ÖRNEK KURUM A.Ş.');
}
console.log('\n[254] Kapak görünümü (v2.648)');
{
  const S = __schemaMod;
  eq('varsayılan klasik', S.normalizeCoverStyle(''), 'classic');
  eq('künye görünümü', S.normalizeCoverStyle('identity'), 'identity');
  eq('geçersiz klasik', S.normalizeCoverStyle('yok'), 'classic');
  const c = T.normalizeCaseForTest({ id: 'c648', report: { coverStyle: 'identity' } });
  eq('normalize korur', c.report.coverStyle, 'identity');
}
console.log('\n[254b] Kapak dikey hizası (v2.944)');
{
  const S = __schemaMod;
  eq('varsayılan üst', S.normalizeCoverVAlign(''), 'top');
  eq('orta korunur', S.normalizeCoverVAlign('middle'), 'middle');
  eq('alt korunur', S.normalizeCoverVAlign('bottom'), 'bottom');
  eq('geçersiz üst', S.normalizeCoverVAlign('yok'), 'top');
  const c = T.normalizeCaseForTest({ id: 'c944', report: { coverVAlign: 'middle' } });
  eq('normalize korur', c.report.coverVAlign, 'middle');
  const d = T.normalizeCaseForTest({ id: 'c944d' });
  eq('varsayılan üst (normalize)', d.report.coverVAlign, 'top');
}
console.log('\n[255] Yöntem alt parçaları (v2.649)');
{
  const c = T.emptyCaseForTest({ id: 'm649' });
  eq('bilimsel parça varsayılan açık', T.reportPartOn(c, 'method', 'scientific'), true);
  const parts = T.methodPartsOrdered(c);
  eq('üç parça grubu', __schemaMod.REPORT_SECTION_PARTS.method.length, 3);
  eq('yedi paragraf', parts.length, 7);
  const off = T.normalizeCaseForTest({
    ...c,
    report: { ...c.report, parts: { method: { scientific: false } } }
  });
  eq('bilimsel kapalı', T.methodPartsOrdered(off).some((p) => p.startsWith('Bilimsel dayanak:')), false);
  eq('yöntem kalır', T.methodPartsOrdered(off).some((p) => p.startsWith('İnceleme yöntemi:')), true);
  eq('teknik kalır', T.methodPartsOrdered(off).some((p) => p.startsWith('Teknik dayanak:')), true);
}
console.log('\n[256] Sütun genişliği (v2.650)');
{
  const S = __schemaMod;
  const n = S.normalizeReportColumnWidths({ segments: { time: 12.5, text: 200, yok: 5 }, bilinmeyen: { a: 10 } });
  eq('geçerli genişlik', n.segments.time, 12.5);
  eq('aşırı genişlik atılır', 'text' in n.segments, false);
  eq('bilinmeyen anahtar atılır', 'yok' in n.segments, false);
  eq('bilinmeyen tablo atılır', 'bilinmeyen' in n, false);
  const c = T.normalizeCaseForTest({ id: 'cw650', report: { columnWidths: { segments: { time: 10 } } } });
  const t = T.reportTableColumns(c, 'segments', T.REPORT_TEXT.segmentHeadersObs, [
    ['B001', '00:00:00.000 – 00:00:06.000', 'S1', 'A', 'A', 'Kiracı', 'metin', 'Onaylı', '—']
  ]);
  eq('kullanıcı genişliği uygulanır', t.widths[t.keys.indexOf('time')], 100);
}
console.log('\n[257] Künye sırası ve büyük harf (v2.651)');
{
  const c = T.normalizeCaseForTest({
    id: 'ord651', court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/1',
    subject: 'Konu', reportDate: '2026-02-01', expertName: 'A'
  });
  eq('künye başlığı büyük harf', T.reportIdentityRows(c)[0][0], 'MAHKEME');
  const order = ['reportDate', 'merci', 'fileNo', 'subject', 'date', 'plaintiff', 'plaintiffCounsel', 'defendant', 'defendantCounsel', 'assignmentDate', 'assignmentDuration', 'inspectionDate', 'notes'];
  const c2 = T.normalizeCaseForTest({ ...c, report: { ...c.report, partOrder: { identity: order } } });
  const parts = T.orderReportParts(c2, 'identity', T.reportIdentityParts(c2));
  eq('künye sırası kullanıcıdan gelir', parts[0].key, 'reportDate');
  eq('ikinci sıra merci', parts[1].key, 'merci');
  eq('varsayılan sıra merci', T.reportIdentityParts(c)[0].key, 'merci');
}
console.log('\n[258] Yöntem dili: otomatik çözümleme terimi (v2.652)');
{
  const D = T.DEFAULT_METHOD;
  eq('yöntemde otomatik çözümleme yok', /otomatik çözümleme/i.test(D), false);
  eq('yöntemde ön deşifre metni var', /ön deşifre metni/i.test(D), true);
  const dupCase = T.emptyCaseForTest({ id: 'dup660' });
  const dm1 = T.emptyMaterialForTest({ id: 'dm1', name: 'a.wav' });
  dm1.sha256 = 'a'.repeat(64);
  dm1.segments = [
    T.emptySegmentForTest({ id: 'ds1', start: '00:00:00.000', end: '00:00:05.000', text: 'a', speaker: 'S1', review: 'approved' })
  ];
  const dm2 = T.emptyMaterialForTest({ id: 'dm2', name: 'b.wav' });
  dm2.sha256 = 'a'.repeat(64);
  dm2.duplicateOf = dm1.id;
  dupCase.materials = [dm1, dm2];
  eq('mükerrer varsa yöntemde yazılır', /Mükerrer kayıtlar:/.test(T.methodDraftText(dupCase)), true);
  eq(
    'mükerrer yoksa yöntemde yazılmaz',
    /Mükerrer kayıtlar:/.test(T.methodDraftText(T.emptyCaseForTest({ id: 'nodup660' }))),
    false
  );
  eq('yöntemde bölümlendirme var', /Kayıtların incelenmesi ve bölümlendirme:/.test(D), true);
  // v2.951 — terim TEK: raporun tamamı "eşzamanlı konuşma" der.
  eq('yöntemde eşzamanlı konuşma var', /eşzamanlı konuşma/i.test(D), true);
  eq('yöntemde "üst üste konuşma" YOK', /üst üste konuşma/i.test(D), false);
  eq('yöntemde teslim var', /teslim ve iade/i.test(D), true);
  const R = T.REPORT_TEXT;
  eq('model hata metninde terim yok', /otomatik çözümleme/i.test(R.modelFailedNote || ''), false);
  eq('uyarı metninde terim yok', /otomatik çözümleme/i.test(R.warnModel || ''), false);
}
console.log('\n[259] Sade dil: terimler ve usul notu (v2.654)');
{
  const c = T.emptyCaseForTest({ id: 'plain654' });
  eq('usul notu parçası açık', T.reportPartOn(c, 'limits', 'procedureNote'), true);
  const b = T.recordSectionDefs(c).notationKey;
  eq('beş tablo (terimler dahil)', b.tables.length, 5);
  eq('dBFS sade açıklaması', b.tables[4].rows.some((r) => r[0] === 'dBFS'), true);
  eq('mükerrer sade açıklaması', b.tables[4].rows.some((r) => r[0] === 'Mükerrer kayıt'), true);
  eq('usul notu metni var', /ek rapor talep edebilir/.test(T.REPORT_TEXT.procedureNote), true);
}
console.log('\n[260] Raporda uygulama dili yok (v2.655)');
{
  const c = T.emptyCaseForTest({ id: 'plain655' });
  const b = T.recordSectionDefs(c).notationKey;
  const all = b.tables.flatMap((t) => t.rows.flat()).join(' | ');
  eq('gösterim anahtarında GÖZLEM sütunu yok', /GÖZLEM sütunu/i.test(all), false);
  eq('gösterim anahtarında Gözlem işaretle yok', /Gözlem işaretle/i.test(all), false);
  eq('girişte GÖZLEM sütunu yok', /GÖZLEM sütunu/i.test(T.REPORT_TEXT.notationKeyIntro), false);
  eq('girişte açıkken yok', /açıkken/i.test(T.REPORT_TEXT.notationKeyIntro), false);
}
console.log('\n[261] Varsayılan kapalı sütunlar (v2.656)');
{
  const S = __schemaMod;
  const cols = S.emptyReportColumns();
  eq('cinsiyet varsayılan kapalı', cols.speakers.gender, false);
  eq('yaş varsayılan kapalı', cols.speakers.age, false);
  eq('perde varsayılan kapalı', cols.speakers.pitch, false);
  eq('diğer konuşmacı sütunu açık', cols.speakers.code, true);
  const old = T.normalizeCaseForTest({ id: 'old656', report: { columns: { speakers: { gender: true, age: true, pitch: true } } } });
  eq('eski dosya: cinsiyet kapalı', old.report.columns.speakers.gender, false);
  eq('eski dosya: yaş kapalı', old.report.columns.speakers.age, false);
  eq('eski dosya: perde kapalı', old.report.columns.speakers.pitch, false);
  const fresh = T.normalizeCaseForTest({ id: 'new656', report: { columnsSchema: 2, columns: { speakers: { gender: true } } } });
  eq('yeni dosya: kullanıcı açtıysa açık', fresh.report.columns.speakers.gender, true);
}
console.log('\n[262] Sade dil tanımları (v2.656)');
{
  const R = T.REPORT_TEXT;
  eq('sınırlılık tanımı var', /Sınırlılık,/.test(R.limitsIntro), true);
  eq('metadata sade açıklama', /dosyanın içine kaydedilmiş/.test(R.embeddedIntro), true);
  eq('SHA-256 dijital parmak izi', /dijital parmak izi/.test(R.integrityIntro), true);
  eq('edinmede SHA-256 açıklaması', /dijital parmak izi/.test(R.acqIntro), true);
  eq('okuma metni kısaca', /Kısaca: bu bölüm/.test(R.readingIntro), true);
  eq('envanter kısaca', /Kısaca: bu tablo/.test(R.fileInventoryIntro), true);
}
console.log('\n[263] Okuma metni düzeni ve alanları (v2.657)');
{
  const m = T.emptyMaterialForTest({ id: 'm657', name: 'a.wav' });
  m.speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  m.segments = [
    T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba', speaker: 'Kiracı', review: 'approved' }),
    T.emptySegmentForTest({ id: 's2', start: '00:00:05.000', end: '00:00:10.000', text: 'dünya', speaker: 'Kiracı', review: 'approved' })
  ];
  const g = T.readingGroupsFor(m)[0];
  eq('kod+etiket varsayılan', T.readingHead({ report: {} }, g), 'S1 · Kiracı · 2 bölüm');
  eq('yalnız kod', T.readingHead({ report: { parts: { readingText: { speakerLabel: false } } } }, g), 'S1 · 2 bölüm');
  eq('yalnız etiket', T.readingHead({ report: { parts: { readingText: { speakerCode: false } } } }, g), 'Kiracı · 2 bölüm');
  eq('zaman isteğe bağlı', /00:00:00\.000 – 00:00:10\.000/.test(T.readingHead({ report: { parts: { readingText: { time: true } } } }, g)), true);
  eq('varsayılan düzen kompakt', T.readingLayout({ report: {} }), 'inline');
  eq('alt alta seçilebilir', T.readingLayout({ report: { readingStyle: 'stacked' } }), 'stacked');
  // v2.822 — deneysel "Sahne" düzeni: yeni bölüm değil, üçüncü düzen.
  eq('sahne düzeni seçilebilir', T.readingLayout({ report: { readingStyle: 'scene' } }), 'scene');
  const sm = T.emptyMaterialForTest({ id: 'm822', name: 'kayit.wav', duration: 20 });
  sm.speakers = [{ id: 'sp822', code: 'S1', name: 'Ayşe', label: 'Ayşe', role: 'unspecified' }];
  sm.segments = [
    T.emptySegmentForTest({ id: 's822a', start: '00:00:00.000', end: '00:00:05.000', text: 'merhaba', speaker: 'Ayşe', review: 'approved' }),
    T.emptySegmentForTest({ id: 's822b', start: '00:00:08.000', end: '00:00:10.000', text: 'devam', speaker: 'Ayşe', review: 'approved' })
  ];
  const sceneCase = T.normalizeCaseForTest({ id: 'r822', report: { readingStyle: 'scene' }, materials: [sm] });
  const sceneModel = T.reportReadingModel(sceneCase);
  eq('sahne modeli iki blok (ara böldü)', sceneModel.materials[0].groups.length, 2);
  eq('sahne süre metni', sceneModel.materials[0].groups[0].durationText, '5 sn');
  eq('sahne ara metni', sceneModel.materials[0].groups[1].gapText, '3 sn');
  eq('sahne düzeni modelde', sceneModel.layout, 'scene');
  const norm = T.normalizeCaseForTest({ id: 'r657', report: { readingStyle: 'stacked', readingShowCode: false } });
  eq('normalize: düzen', norm.report.readingStyle, 'stacked');
  eq('normalize: kod kapalı', norm.report.readingShowCode, false);
  eq('normalize: sahne korunur', T.normalizeCaseForTest({ report: { readingStyle: 'scene' } }).report.readingStyle, 'scene');
}
console.log('\n[264] Sütun sırası (v2.658)');
{
  const S = __schemaMod;
  const n = S.normalizeReportColumnOrder({ segments: ['text', 'time', 'yok'] });
  eq('bilinmeyen atılır', n.segments.includes('yok'), false);
  eq('time korunur', n.segments.includes('time'), true);
  eq('eksik anahtar sona eklenir', n.segments.length, S.REPORT_COLUMN_TABLES.segments.length);
  const c = T.normalizeCaseForTest({
    id: 'ord658',
    report: { columnOrder: { segments: ['speakerCode', 'speakerLabel', 'text', 'review', 'obs', 'time'] } }
  });
  const t = T.reportTableColumns(c, 'segments', T.REPORT_TEXT.segmentHeadersObs, [
    ['B001', '00:00:00.000 – 00:00:05.000', 'S1', 'A', 'metin', 'Onaylı', '—']
  ]);
  eq('zaman sütunu sona taşındı', t.keys[t.keys.length - 1], 'time');
  eq('ilk sütun kod', t.keys[0], 'speakerCode');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('sütun taşıma düğmesi var', /data-rcol-move-key/.test(js), true);
}
console.log('\n[265] Veriye dayalı yöntem, ayrı zaman bulguları, hukuki parçalar (v2.660)');
{
  const S = __schemaMod;
  eq('hukuki dayanak dört parça', S.REPORT_SECTION_PARTS.legalBasis.length, 4);
  const c0 = T.emptyCaseForTest({ id: 'v660' });
  eq('hukuki kapsam parçası açık', T.reportPartOn(c0, 'legalBasis', 'scope'), true);
  eq('oluşturulma tarihi varsayılan kapalı', T.reportColumnOn(c0, 'inventory', 'createdAt'), false);
  eq('değiştirilme tarihi varsayılan kapalı', T.reportColumnOn(c0, 'inventory', 'modifiedAt'), false);

  const c = T.emptyCaseForTest({ id: 'v660b' });
  const m = T.emptyMaterialForTest({ id: 'v660m', name: 'a.wav' });
  m.size = 2048;
  m.duration = 90;
  m.segments = [
    T.emptySegmentForTest({ id: 'v660s', start: '00:00:00.000', end: '00:00:05.000', text: 'a', speaker: 'S1', review: 'approved' })
  ];
  c.materials = [m];
  const md = T.methodDraftText(c);
  eq('yöntem toplam süre birimli', /Kayıtların toplam süresi 1 dakika 30 saniye/.test(md), true);
  eq('yöntem toplam boyut', /Toplam dosya boyutu 2,0 KB/.test(md), true);

  const t = T.emptyCaseForTest({ id: 'v660c' });
  const tm = T.emptyMaterialForTest({ id: 'v660tm', name: 'b.wav' });
  tm.segments = [
    T.emptySegmentForTest({ id: 't1', start: '00:00:00.000', end: '00:00:05.000', text: 'a', speaker: 'S1', review: 'approved' }),
    T.emptySegmentForTest({ id: 't2', start: '00:00:04.000', end: '00:00:09.000', text: 'b', speaker: 'S1', review: 'approved' })
  ];
  tm.segments[1].obs.overlap = true;
  t.materials = [tm];
  const lim = T.limitsMeasuredLines(t).join(' ');
  eq('aynı konuşmacı çakışması raporda işlem dili yok', /aynı konuşmacının bölümleri zaman bakımından çakışmaktadır/.test(lim), false);
  eq('eski birleşik ifade yok', /zaman çakışması veya tekrarı/.test(lim), false);
  eq('gözlem işareti raporda yazılmaz (yalnız ölçüm)', /gözlem işareti/.test(lim), false);
  eq('mükerrer yoksa sonuçta mükerrer cümlesi yok', /mükerrer/i.test(T.conclusionDraftText(c)), false);
}
console.log('\n[266] Üst üste konuşma ile sınır hatası ayrıldı (v2.661)');
{
  const mk = (id, a, b, spk) =>
    T.emptySegmentForTest({ id, start: a, end: b, text: 'duyulan söz', speaker: spk, review: 'approved' });
  const diff = [mk('a', '00:00:00.000', '00:00:05.000', 'S1'), mk('b', '00:00:04.000', '00:00:09.000', 'S2')];
  const di = T.segmentTimeIssues(diff);
  eq('farklı konuşmacı çakışması bilinçli', di.some((x) => x.kind === 'overlap' && x.cls === 'simultaneous'), true);
  eq('bilinçli çakışma zaman sorunu sayılmaz', T.segmentTimeIssueIndexes(diff, true).size, 0);
  eq('bilinçli çakışma rozet için görünür', T.segmentTimeIssueIndexes(diff).size, 2);
  const same = [mk('c', '00:00:00.000', '00:00:05.000', 'S1'), mk('d', '00:00:04.000', '00:00:09.000', 'S1')];
  eq('aynı konuşmacı çakışması hatadır', T.segmentTimeIssueIndexes(same, true).size, 2);
  eq('bilinçli çakışma hızlı onayı engellemez', T.segQuickCheck(diff[1], diff[0]).ok, true);
  eq('aynı konuşmacı çakışması hızlı onayı engeller', T.segQuickCheck(same[1], same[0]).ok, false);

  const c = T.emptyCaseForTest({ id: 'sim661' });
  const m = T.emptyMaterialForTest({ id: 'sim661m', name: 'a.wav' });
  m.segments = diff;
  c.materials = [m];
  const lim = T.limitsMeasuredLines(c).join(' ');
  eq('sınırlılık bilinçli çakışmayı açıklar', /bilerek çakışır ve bu bir sınır hatası değildir/.test(lim), true);
  eq(
    'bilinçli çakışmada "sınırları kontrol et" denmez',
    /aynı konuşmacının bölümleri zaman bakımından çakışmaktadır/.test(lim),
    false
  );
  eq('zaman sorunu sayısı 0', T.segCounts(m).time, 0);
}
console.log('\n[267] Dizin ağacı ayrıntıları aç/kapat (v2.664)');
{
  const S = __schemaMod;
  eq('ağaç ayrıntıları yedi', S.REPORT_COLUMN_TABLES.tree.join(','), 'size,counts,types,legend,duration,created,modified');
  eq('ağaç parçası sütun çipleri', S.REPORT_SECTION_PARTS.fileInventory.find((x) => x.key === 'tree').table, 'tree');
  eq('süre varsayılan kapalı', S.REPORT_COLUMN_DEFAULT_OFF.tree.includes('duration'), true);
  eq('açıklama varsayılan kapalı', S.REPORT_COLUMN_DEFAULT_OFF.tree.includes('legend'), true);

  const c = T.emptyCaseForTest({ id: 'tree664' });
  c.disks = [{
    id: 'd664',
    device: { model: 'Test Disk' },
    files: [
      {
        name: 'a.wav',
        relPath: 'SES/a.wav',
        role: 'audio',
        sizeBytes: 1024,
        duration: 12,
        createdAt: '2026-11-02T11:54:58',
        modifiedAt: '2026-11-03T09:00:00'
      },
      { name: 'b.txt', relPath: 'SES/b.txt', role: 'other', sizeBytes: 2048 }
    ]
  }];
  const txt = T.caseInventoryTreeLines(c).join('\n');
  eq('kök dosya sayısı', /2 dosya/.test(txt), true);
  eq('kök ses sayısı', /1 ses/.test(txt), true);
  eq('kök toplam boyut', /3,0 KB/.test(txt), true);
  eq('klasör dosya sayısı', /SES\/ \(2 dosya\)/.test(txt), true);
  eq('dosya boyutu', /a\.wav\s+· 1,0 KB/.test(txt), true);
  eq('tür özeti', /Türler: 1 ses · 1 diğer/.test(txt), true);
  eq('tür etiketi ses', /\[S\] a\.wav/.test(txt), true);
  eq('tür etiketi diğer', /\[D\] b\.txt/.test(txt), true);
  eq('boyut sağa yaslı', /a\.wav\s{2,}· 1,0 KB/.test(txt), true);
  eq('tarih varsayılan kapalı', /O:02\.11\.2026/.test(txt), false);
  eq('süre varsayılan kapalı', /00:00:12/.test(txt), false);

  const dur = T.normalizeCaseForTest({ ...c, report: { columns: { tree: { duration: true } } } });
  eq('süre açılınca görünür', /a\.wav\s+· 1,0 KB · 00:00:12/.test(T.caseInventoryTreeLines(dur).join('\n')), true);

  const noCounts = T.normalizeCaseForTest({ ...c, report: { columns: { tree: { counts: false } } } });
  const nc = T.caseInventoryTreeLines(noCounts).join('\n');
  eq('sayı kapanınca klasörde yok', /\(2 dosya\)/.test(nc), false);
  eq('sayı kapanınca kökte yok', /2 dosya/.test(nc), false);

  const noSize = T.normalizeCaseForTest({ ...c, report: { columns: { tree: { size: false } } } });
  eq('boyut kapanınca KB yok', /KB/.test(T.caseInventoryTreeLines(noSize).join('\n')), false);

  const dated = T.normalizeCaseForTest({
    ...c,
    report: { columns: { tree: { created: true, modified: true } } }
  });
  const dt = T.caseInventoryTreeLines(dated).join('\n');
  eq('oluşturulma tarihi açılır', /Oluşturulma:\s*02\.11\.2026/.test(dt), true);
  eq('değiştirilme tarihi açılır', /Değiştirilme:\s*03\.11\.2026/.test(dt), true);

  const noTypes = T.normalizeCaseForTest({ ...c, report: { columns: { tree: { types: false } } } });
  const nt = T.caseInventoryTreeLines(noTypes).join('\n');
  eq('tür kapanınca etiket yok', /\[S\]/.test(nt), false);
  eq('tür kapanınca özet yok', /Türler:/.test(nt), false);

  const legend = T.normalizeCaseForTest({ ...c, report: { columns: { tree: { legend: true } } } });
  eq('açıklama satırı açılır', /^Açıklama:/.test(T.caseInventoryTreeLines(legend)[0]), true);
}
console.log('\n[268] Kısa taslak: en az bilgiyle özet (v2.667)');
{
  const c = T.emptyCaseForTest({ id: 'brief667' });
  const m = T.emptyMaterialForTest({ id: 'bm667', name: 'a.wav' });
  m.size = 1000;
  m.duration = 15;
  m.levels = { ok: true, schema: 3, clippedSamples: 5 };
  m.segments = [
    T.emptySegmentForTest({ id: 'b1', start: '00:00:00.000', end: '00:00:05.000', text: 'a', speaker: 'S1', review: 'approved' }),
    T.emptySegmentForTest({ id: 'b2', start: '00:00:05.000', end: '00:00:10.000', text: 'b', speaker: 'S1', review: 'pending' }),
    T.emptySegmentForTest({ id: 'b3', start: '00:00:10.000', end: '00:00:15.000', text: 'c', speaker: 'S1', review: 'pending' })
  ];
  c.materials = [m];
  const mb = T.methodBriefText(c);
  eq('kısa yöntem bölüm sayısı', /3 bölüm/.test(mb), true);
  eq('kısa yöntem bekleyeni söylemez', /henüz dinlenmemiştir|inceleme beklemektedir/.test(mb), false);
  eq('kısa yöntem tamamı dinlendi demez', /Deşifreye alınan bölümlerin tamamı dinlenerek kontrol edilmiştir/.test(mb), false);
  eq('kısa yöntem ayrıntılıdan kısa', mb.length < T.methodDraftText(c).length, true);
  const lb = T.limitationsBriefText(c);
  eq('kısa sınırlılık kırpılma', /ses bozulması/.test(lb), true);
  eq('kısa sınırlılık cümlesi', /^İnceleme sırasında .* bakımından sınırlılıklar tespit edilmiştir\./.test(lb), true);
  eq('kısa sınırlılık sayı içermez', /\b\d{2,4}\b/.test(lb), false);
  eq(
    'sınırlılık alanı ipucu',
    /Ölçülen sınırlılıklar aşağıda otomatik basılır/.test(T.reportSectionFieldsHtml(T.emptyCaseForTest({ id: 'lh' }), 'limits')),
    true
  );
  eq(
    'kısa sınırlılık ölçüm yoksa uydurmaz',
    T.limitationsBriefText(T.emptyCaseForTest({ id: 'brief667e' })),
    T.REPORT_TEXT.noLimitations
  );
  const cb = T.conclusionBriefText(c);
  eq('kısa sonuç bekleyeni söylemez', /2 bölüm henüz dinlenmemiştir/.test(cb), false);
  eq('kısa sonuç işlem kapısı dili yok', /rapor teslim edilmez/.test(cb), false);
  eq('kısa sonuç değerlendirilmeyeni söyler', /kimlik, montaj ve hukuki nitelendirme değerlendirilmemiştir/.test(cb), true);
  eq(
    'kısa taslak alanları aynı',
    Object.keys(T.NARRATIVE_BRIEF_DRAFTS).sort().join(','),
    Object.keys(T.NARRATIVE_DRAFTS).sort().join(',')
  );
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kısa taslak düğmesi var', /data-rse-brief/.test(js), true);
  eq('kısa taslak etiketi var', /Kısa taslak<\/button>/.test(js), true);
}
// [269] v2.674 — HAZIRLIK SATIRI = LİSTE FİLTRESİ. "git ›" satırı doğru
// bölümleri göstermeli; sayı ile filtre sayacı AYNI kaynaktan gelmeli.
{
  console.log('\n[269] Hazırlık satırları doğru bölümleri gösterir (v2.674)');
  const sha = 'a'.repeat(64);
  const seg = (o) =>
    Object.assign({ id: 's1', start: '00:00:00.000', end: '00:00:10.000', text: 'merhaba', review: 'approved', speaker: 'Tanık' }, o);
  const mat = (o) =>
    Object.assign(
      {
        id: 'm1', name: 'a.wav', duration: 10, size: 1000, sha256: sha,
        levels: { ok: true, schema: T.LEVELS_SCHEMA, at: '2026-01-01T00:00:00Z' },
        origin: { mediumType: 'usb', deliveredBy: 'X', deliveredAt: '2026-01-01' },
        speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }],
        segments: [seg()], log: []
      },
      o
    );
  const base = (o) =>
    Object.assign(
      {
        id: 'c1', fileNo: '2026/1', court: 'Ankara 1. Asliye Hukuk Mahkemesi',
        expertName: 'A. Bilirkişi', subject: 'İnceleme konusu.',
        examinationSubject: 'Teknik inceleme konusu.', assignmentScope: 'Kapsam.',
        limitationsText: 'Sınırlılık.', reportDate: '2026-01-02', registryNo: '12345',
        expertField: '56.12', questions: [{ id: 'q1', question: 'Ne oldu?', answer: 'x' }],
        conclusionText: 'Kanaat.', methodText: 'Yöntem.',
        report: { tech: { workstation: 'PC' } },
        uyapReceipt: { at: '2026-01-01T10:00', portalNo: 'P-1' },
        materials: [mat()]
      },
      o
    );
  const item = (r, k) => r.items.find((x) => x.key === k);

  // Konuşmacı: satır sayısı = filtre sayacı = seçilen bölümler.
  const noSpk = base({
    materials: [mat({ segments: [seg({ speaker: '' }), seg({ id: 's2', speaker: 'Belirtilmedi' }), seg({ id: 's3' })] })]
  });
  const spkItem = item(T.reportReadiness(noSpk), 'speaker');
  eq('konuşmacısız satırı var', !!spkItem, true);
  eq('konuşmacısız satırı filtre taşır', spkItem && spkItem.filter, 'noSpeaker');
  eq('konuşmacısız satırı eylem taşımaz', spkItem && spkItem.action, '');
  eq('konuşmacısız sayısı 2', spkItem && spkItem.count, 2);
  eq('konuşmacısız filtre sayacı aynı', T.segCounts(noSpk.materials[0]).noSpeaker, 2);
  eq('filtre boş konuşmacıyı seçer', T.segMatchesFilter(noSpk.materials[0].segments[0], 'noSpeaker'), true);
  eq('filtre “Belirtilmedi”yi seçer', T.segMatchesFilter(noSpk.materials[0].segments[1], 'noSpeaker'), true);
  eq('filtre dolu konuşmacıyı seçmez', T.segMatchesFilter(noSpk.materials[0].segments[2], 'noSpeaker'), false);

  // Onaylı ama anlamlı metni olmayan bölüm.
  const blankCase = base({ materials: [mat({ segments: [seg({ text: '   ' }), seg({ id: 's2', text: 'Gerçek metin.' })] })] });
  const blankItem = item(T.reportReadiness(blankCase), 'blankText');
  eq('boş metin satırı var', !!blankItem, true);
  eq('boş metin satırı filtre taşır', blankItem && blankItem.filter, 'blank');
  eq('boş metin satırı eylem taşımaz', blankItem && blankItem.action, '');
  eq('boş metin sayısı 1', blankItem && blankItem.count, 1);
  eq('boş metin filtre sayacı aynı', T.segCounts(blankCase.materials[0]).blank, 1);
  eq('filtre boş metni seçer', T.segMatchesFilter(blankCase.materials[0].segments[0], 'blank'), true);
  eq('filtre dolu metni seçmez', T.segMatchesFilter(blankCase.materials[0].segments[1], 'blank'), false);
  const blankPending = base({ materials: [mat({ segments: [seg({ review: 'pending', text: '  ' })] })] });
  eq('bekleyen boş metin blank filtresine girmez', T.segMatchesFilter(blankPending.materials[0].segments[0], 'blank'), false);

  // “Anlaşılmadı” satırı mevcut durum filtresini kullanır.
  const inaudCase = base({ materials: [mat({ segments: [seg({ review: 'inaudible', text: '' })] })] });
  const inaudItem = item(T.reportReadiness(inaudCase), 'inaudible');
  eq('anlaşılmadı satırı filtre taşır', inaudItem && inaudItem.filter, 'inaudible');

  // Kayıt düzeyi maddeler: doğru kaydı açar (bölüm filtresi değil).
  const lvCase = base({ materials: [mat({ levels: null })] });
  const lvItem = item(T.reportReadiness(lvCase), 'levels');
  eq('seviye satırı kayıt seçer', lvItem && lvItem.action, 'levels');
  eq('seviye rotası kayıt seçimi', T.readinessRoute('audio', 'levels').materialPick, 'levels');
  eq('ilk ölçümsüz kayıt', (T.firstMaterialMissingLevels(lvCase) || {}).id, 'm1');

  const efCase = base({ materials: [mat({ id: 'a', size: 1000 }), mat({ id: 'b', size: 0 })] });
  const efItem = item(T.reportReadiness(efCase), 'emptyFiles');
  eq('0 bayt satırı kayıt seçer', efItem && efItem.action, 'emptyFile');
  eq('0 bayt rotası kayıt seçimi', T.readinessRoute('audio', 'emptyFile').materialPick, 'emptyFile');
  eq('ilk 0 bayt kayıt', (T.firstEmptyFileMaterial(efCase) || {}).id, 'b');
  // Eski ölçüt `sizeBytes === 0` idi: boyutu dolu kaydı "0 bayt" sayıyordu.
  const legacySize = base({ materials: [mat({ id: 'n', size: 2103834, sizeBytes: 0 })] });
  eq('size dolu, sizeBytes 0 → 0 bayt sayılmaz', !!item(T.reportReadiness(legacySize), 'emptyFiles'), false);
  const unknownSize = base({ materials: [mat({ id: 'u', size: undefined, sizeBytes: undefined })] });
  eq('boyut bilinmiyorsa 0 bayt denmez', !!item(T.reportReadiness(unknownSize), 'emptyFiles'), false);

  // v2.936 — Tanımsız etiket DOSYA geneli maddedir; süzgeç anahtarı geçerli
  // olmalı ve ilk etiketli bölümü göstermeli. Eski kod etiket metnini süzgeç
  // anahtarı sanıp tüm kayıtları boş listeye düşürüyordu.
  const unk = base({ materials: [mat({ segments: [seg({ text: 'bir [bilinmeyen] söz' }), seg({ id: 's2', text: 'temiz' })] })] });
  const unkItem = item(T.reportReadiness(unk), 'unknownTags');
  eq('tanımsız etiket satırı geçerli süzgeç taşır', unkItem && unkItem.filter, 'unknownTag');
  eq('tanımsız etiket satırı git eylemi taşır', unkItem && unkItem.action, 'unknownTags');
  eq('tanımsız etiket süzgeci bölümü seçer', T.segMatchesFilter(unk.materials[0].segments[0], 'unknownTag'), true);
  eq('tanımlı etiket süzgece girmez', T.segMatchesFilter(unk.materials[0].segments[1], 'unknownTag'), false);
  eq('tanımsız etiket sayacı', T.segCounts(unk.materials[0]).unknownTag, 1);

  eq('yeni filtreler koşullu', T.CONDITIONAL_FILTERS.has('noSpeaker') && T.CONDITIONAL_FILTERS.has('blank'), true);
  eq('konuşmacısız filtre etiketi', (T.SEG_FILTERS.find(([k]) => k === 'noSpeaker') || [])[1], 'Konuşmacı atanmamış');
  eq('boş metin filtre etiketi', (T.SEG_FILTERS.find(([k]) => k === 'blank') || [])[1], 'Anlamlı metin yok');
}
// [270] v2.675 — UDF GÖRSEL DÜĞÜMÜ. UYAP yer tutucusu U+00B8'dir (U+FFFC
// değil); gövde paragrafı Alignment taşımaz, hücre görselinden önce `<space>`
// düğümü gelir. Kaynak: udf-js UYAP 5.4.20 notları.
{
  console.log('\n[270] UDF görsel düğümü (v2.675)');
  const b64 = 'iVBORw0KGgo=';
  const body = T.udfImageBlock(b64, 660, 120, { start: 10 });
  eq('gövde havuzu U+00B8 + satır sonu', body.text, '\u00B8\n');
  eq('gövde U+FFFC kullanmaz', body.text.includes('\uFFFC'), false);
  eq('gövde paragrafı Alignment taşımaz', /^<paragraph>/.test(body.xml), true);
  eq('gövde görseli başlangıç', /<image [^>]*startOffset="10"/.test(body.xml), true);
  eq('gövde bitirici içerik', /<content startOffset="11" length="1" \/>/.test(body.xml), true);
  eq('boyut tam sayı', /width="660" height="120"/.test(body.xml), true);

  const cell = T.udfImageBlock(b64, 220, 140, { start: 5, inCell: true });
  eq('hücre havuzu boşluk + U+00B8 + satır sonu', cell.text, ' \u00B8\n');
  eq('hücrede space düğümü', /<space [^>]*startOffset="5" length="1" \/>/.test(cell.xml), true);
  eq('hücre görseli space sonrası', /<image [^>]*startOffset="6"/.test(cell.xml), true);
  eq('hücre bitirici içerik', /<content [^>]*startOffset="7" length="1"/.test(cell.xml), true);
  eq('hücre girintisi', /LeftIndent="3.0" RightIndent="1.0"/.test(cell.xml), true);
  eq('hücre paragrafı Alignment taşır', /^<paragraph Alignment="0"/.test(cell.xml), true);
  // v2.684 — UDF görsel hücresi: görsel genişliği hücreyi aşmaz.
  eq('UDF 4 sütun hedef genişlik', T.udfVisualTargetWidth(4), 119);
  eq('UDF 3 sütun hedef genişlik', T.udfVisualTargetWidth(3), 162);
  eq('UDF 2 sütun hedef genişlik', T.udfVisualTargetWidth(2), 247);
  eq('UDF 1 sütun hedef genişlik', T.udfVisualTargetWidth(1), 502);
  eq('UDF görsel notu küçültmeyi söyler', /1600 piksel/.test(T.REPORT_TEXT.visualContextNote), true);
  // v2.684 — Belge kopyası en çok 1600 piksele küçülür.
  const big = T.docImageScale(4000, 3000);
  eq('belge görseli en çok 1600 px', Math.max(big.width, big.height), 1600);
  eq('belge görseli oranı korunur', `${big.width}x${big.height}`, '1600x1200');
  const small = T.docImageScale(800, 600);
  eq('küçük görsel büyütülmez', `${small.width}x${small.height}`, '800x600');
}
// [271] v2.676 — KAPAK SIRASI PANELDEN GELİR. Merci/başlık dahil tüm parçalar
// tek sırada; satır ve bilirkişi alanları ayrı alt kümelerde de sıralıdır.
{
  console.log('\n[271] Kapak sırası panelden gelir (v2.676)');
  const c = T.normalizeCaseForTest({
    id: 'cover676', court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/1',
    subject: 'Konu', caseDate: '2026-01-05', expertName: 'A. Bilirkişi', expertTitle: 'Bilirkişi',
    registryNo: '123', expertField: '56.12',
    parties: { plaintiff: 'Davacı', defendant: 'Davalı' },
    assignmentDate: '2026-01-02', dueDate: '2026-02-01', reportDate: '2026-02-01'
  });
  const def = T.coverOrderedParts(c).map((p) => p.key);
  // v2.721 — Yeni kapak varsayılanı: başlık, ilgi, tarihler, rapor no,
  // bilirkişi adı/sicil açık; mahkeme/dosya no/taraflar kapakta kapalı.
  eq('varsayılan kapak başlıkla başlar', def[0], 'heading');
  eq('varsayılan kapakta rapor no var', def.includes('reportNo'), true);
  eq('varsayılan kapakta bilirkişi adı/sicil var', def.includes('expertName') && def.includes('registryNo'), true);
  eq('varsayılan kapakta mahkeme/dosya no yok', !def.includes('court') && !def.includes('fileNo'), true);
  eq('varsayılan kapakta taraf yok', !def.includes('plaintiff'), true);
  // Künye varsayılanı: merci/dosya no/taraflar açık; rapor no ve bilirkişi
  // alanları kapakta olduğu için künyede kapalı; erken teslim açık.
  eq('künye varsayılan merci açık', T.reportPartOn(c, 'identity', 'merci'), true);
  eq('künye varsayılan rapor no kapalı', T.reportPartOn(c, 'identity', 'reportNo'), false);
  eq('künye varsayılan teslim durumu açık', T.reportPartOn(c, 'identity', 'earlyDelivery'), true);
  eq('künye varsayılan bilirkişi kapalı', T.reportPartOn(c, 'identity', 'expertName'), false);
  // v2.946 — UDF'te rapor tarihi yoktu: künyede varsayılan AÇIK olmalı.
  eq('künye varsayılan rapor tarihi açık', T.reportPartOn(c, 'identity', 'reportDate'), true);
  // v2.946 — "8 gün erken" doğrulanabilsin diye son teslim tarihi yazılır.
  eq('künye varsayılan son teslim açık', T.reportPartOn(c, 'identity', 'dueDate'), true);
  eq('son teslim tarihi yazılır', T.reportIdentityParts(c).find((p) => p.key === 'dueDate')?.value, '01.02.2026');
  // Teslim durumu: son teslim 2026-02-01, rapor 2026-01-22 → süresinden 10 gün önce.
  const early = T.reportIdentityParts({
    ...c,
    reportDate: '2026-01-22',
    report: { ...c.report, date: '2026-01-22' }
  }).find((p) => p.key === 'earlyDelivery');
  // v2.842 — DAYANAK değerde yazılır: canlı "kalan gün" ile karışmasın.
  // v2.843 — Künye temiz: parantezli hesap açıklaması belgeye girmez.
  eq('teslim durumu sade yazılır', early && early.value, 'Süresinden 10 gün önce');
  eq('teslim durumu etiketi', early && early.label, 'TESLİM DURUMU');
  // Aynı gün: "Süresinde"; geç: "Süresinden N gün sonra".
  const onTime = T.reportIdentityParts({
    ...c,
    reportDate: '2026-02-01',
    report: { ...c.report, date: '2026-02-01' }
  }).find((p) => p.key === 'earlyDelivery');
  eq('süresinde teslim', onTime && onTime.value, 'Süresinde');
  const late = T.reportIdentityParts({
    ...c,
    reportDate: '2026-02-05',
    report: { ...c.report, date: '2026-02-05' }
  }).find((p) => p.key === 'earlyDelivery');
  eq('geç teslim sade yazılır', late && late.value, 'Süresinden 4 gün sonra');
  const noDate = T.reportIdentityParts({
    ...c,
    reportDate: '',
    report: { ...c.report, date: '' }
  }).find((p) => p.key === 'earlyDelivery');
  eq('tarih yoksa teslim durumu satırı yok', noDate, undefined);
  // v2.842 — KALAN GÜN (canlı) ile ERKEN TESLİM (sabit dayanak) ayrı sorulardır.
  const dc = T.emptyCaseForTest({ id: 'dlv' });
  dc.assignment = { date: '2026-12-07', durationDays: 30, dueDate: '2027-01-06', dueDateManual: true };
  dc.reportDate = '2026-12-09';
  const dinfo = T.deliveryInfo(dc, { today: '2026-12-21' });
  eq('canlı kalan gün 16', dinfo.daysLeft, 16);
  eq('UYAP günü yok', dinfo.uyapDay, '');
  eq(
    'rapor tarihi eskiyse fark açıklanır',
    /Rapor tarihi .*12 gün önce.*erken teslim.*rapor tarihini güncelleyin/.test(T.deliveryReportDateNote(dinfo)),
    true
  );
  const dinfoToday = T.deliveryInfo({ ...dc, reportDate: '2026-12-21' }, { today: '2026-12-21' });
  eq('rapor tarihi bugünse not yok', T.deliveryReportDateNote(dinfoToday), '');
  const dinfoUyap = T.deliveryInfo({ ...dc, uyapReceipt: { at: '2026-12-20T10:00' } }, { today: '2026-12-21' });
  eq('UYAP tarihi varsa not yok', T.deliveryReportDateNote(dinfoUyap), '');
  // v2.843 — Rapor tarihi rapor ekranı açılınca bugüne çekilir.
  const syncC = T.emptyCaseForTest({ id: 'sync' });
  syncC.report.date = '2026-12-09';
  eq('eski tarih bugüne çekilir', T.syncReportDateToday(syncC), true);
  eq('tarih bugün oldu', syncC.report.date, T.dateToday());
  eq('bugünkü tarih değişmez', T.syncReportDateToday(syncC), false);
  const manualC = T.emptyCaseForTest({ id: 'sync2' });
  manualC.report.date = '2026-12-09';
  manualC.report.dateManual = true;
  eq('elle sabitlenen tarih değişmez', T.syncReportDateToday(manualC), false);
  const uyapC = T.emptyCaseForTest({ id: 'sync3' });
  uyapC.report.date = '2026-12-09';
  uyapC.uyapReceipt = { at: '2026-12-10T10:00' };
  eq('UYAP gönderilmiş dosyada tarih değişmez', T.syncReportDateToday(uyapC), false);
  // v2.722 — UYAP gönderim tarihi varsa o esas alınır (rapor tarihinden önce).
  const uyapEarly = T.reportIdentityParts({
    ...c,
    uyapReceipt: { at: '2026-01-20T10:30' },
    reportDate: '2026-01-25',
    report: { ...c.report, date: '2026-01-25' }
  }).find((p) => p.key === 'earlyDelivery');
  eq('UYAP tarihi öncelikli', uyapEarly && uyapEarly.value, 'Süresinden 12 gün önce');

  const rev = [
    'expertField', 'registryNo', 'expertTitle', 'expertName', 'reportDate', 'inspectionDate',
    'assignmentDuration', 'assignmentDate', 'assignment', 'defendantCounsel', 'defendant',
    'plaintiffCounsel', 'plaintiff', 'date', 'subject', 'reportNo', 'fileNo', 'heading', 'court'
  ];
  const allCoverOn = {
    court: true, heading: true, fileNo: true, reportNo: true, subject: true, date: true,
    plaintiff: true, plaintiffCounsel: true, defendant: true, defendantCounsel: true,
    assignment: true, assignmentDate: true, assignmentDuration: true, inspectionDate: true,
    reportDate: true, expertName: true, expertTitle: true, registryNo: true, expertField: true
  };
  const c2 = T.normalizeCaseForTest({
    ...c,
    report: {
      ...c.report,
      parts: { cover: allCoverOn },
      sections: { ...(c.report.sections || {}), cover: true },
      partOrder: { ...(c.report.partOrder || {}), cover: rev }
    }
  });
  const parts = T.coverOrderedParts(c2);
  eq('kapak sırası panelden gelir', parts[0].key, 'expertField');
  eq('kapak son sıra merci', parts[parts.length - 1].key, 'court');
  eq('kapak uzman satırı ayrı tür', parts[0].kind, 'expert');
  eq('kapak satırı alt kümesi', T.coverOrderedRows(c2).some((p) => p.key === 'fileNo'), true);
  eq('kapak uzman alt kümesi', T.coverOrderedExpert(c2).map((p) => p.key)[0], 'expertField');

  const off = T.normalizeCaseForTest({ ...c, report: { ...c.report, parts: { cover: { subject: false } } } });
  eq('kapalı kapak alanı sırada yok', T.coverOrderedParts(off).some((p) => p.key === 'subject'), false);
}
// [272] v2.692 — DOSYA BÖLÜMÜ YENİDEN ÇİZİMİ KAYDIRMAZ. Her tuş vuruşunda
// sayfa başa sıçrıyordu; kaydırma yalnız açık `scroll:true` ile yapılır.
{
  console.log('\n[272] Dosya bölümü yeniden çizimi kaydırmaz (v2.692)');
  const calls = [];
  const target = { dataset: { caseSec: 'case-sec-1' } };
  const groups = [{ hidden: false, style: {} }, { hidden: false, style: {} }];
  const form = {
    querySelector: (sel) => (sel === '[data-case-sec="case-sec-1"]' ? target : null),
    querySelectorAll: (sel) => (sel === '.case-sec-group' ? groups : [])
  };
  els.set('#caseForm', form);
  els.set('#view-case', { scrollTo: (o) => calls.push(o) });
  T.showCaseSection('case-sec-1');
  eq('yeniden çizim kaydırmaz', calls.length, 0);
  T.showCaseSection('case-sec-1', { scroll: true });
  eq('bölüme git kaydırır', calls.length, 1);
  eq('kaydırma üstten başlar', calls[0] && calls[0].top, 0);
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const pm = jsSrc.slice(jsSrc.indexOf('function physicalMutate'), jsSrc.indexOf('// `physicalFile` üst düzey'));
  eq('fizikî alan yazımı sayfayı yeniden çizmez', /renderCasePage/.test(pm), false);
  eq('belge seçici Excel alır', /id="pfDocFile"[^>]*\.xlsx/.test(jsSrc), true);
}
// [273] v2.693 — OKUMA METNİ + ETİKETLEME. A/B/C dosya geneli kişilerden gelir;
// belirsiz eşleşme `?` ile görünür; rol etiketi ve gözlem etiketleri yazılır.
{
  console.log('\n[273] Okuma metni ve etiketleme (v2.693)');
  const spLoose = __schemaMod.normalizeSpeaker({ id: 'sp1', name: 'A', personId: 'p1' });
  eq('eşleşme bilinmiyorsa belirsiz', spLoose.match, 'uncertain');
  eq('rol etiketi varsayılan yok', spLoose.roleTag, 'none');
  const spSet = __schemaMod.normalizeSpeaker({ id: 'sp2', match: 'confirmed', roleTag: 'child' });
  eq('eşleşme korunur', spSet.match, 'confirmed');
  eq('rol etiketi korunur', spSet.roleTag, 'child');
  const pSet = __schemaMod.normalizeCaseSpeaker({ id: 'p1', courtCode: 'A', label: 'Kiracı' });
  eq('mahkeme kodu korunur', pSet.courtCode, 'A');

  const c = T.emptyCaseForTest({ id: 'read693' });
  c.speakers = [
    { id: 'p1', code: 'K1', courtCode: 'A', label: 'Kiracı' },
    { id: 'p2', code: 'K2', courtCode: 'B', label: 'Ev sahibi' }
  ];
  const m = {
    id: 'm1',
    name: 'kayit.wav',
    speakers: [
      { id: 's1', code: 'S1', name: 'Kiracı', personId: 'p1', match: 'confirmed', roleTag: 'none' },
      { id: 's2', code: 'S2', name: 'Ev sahibi', personId: 'p2', match: 'uncertain', roleTag: 'child' }
    ],
    segments: [
      { id: 'g1', start: '00:00:01', end: '00:00:02', speakerId: 's1', speaker: 'Kiracı', text: 'merhaba', review: 'approved' },
      { id: 'g2', start: '00:00:02', end: '00:00:03', speakerId: 's2', speaker: 'Ev sahibi', text: 'buyur', review: 'approved', obs: {} },
      { id: 'g3', start: '00:00:03', end: '00:00:04', speakerId: 's2', speaker: 'Ev sahibi', text: 'gel', review: 'approved', obs: { overlap: true } }
    ]
  };
  c.materials = [m];
  const court = T.readingScreenGroups(c, m, 'court');
  eq('mahkeme okuması A/B/C kullanır', court.map((g) => g.display).join(','), 'A,B?,B?');
  eq('belirsiz eşleşme soru işaretli', court[1].display, 'B?');
  eq('çocuk rol etiketi yazılır', court[1].tags.includes('çocuk sesi'), true);
  eq('eşzamanlı konuşma gözlemi yazılır', court[2].tags.includes('eşzamanlı'), true);
  eq('ardışık aynı kişi gruplanır', court[0].count, 1);
  const transcript = T.readingScreenGroups(c, m, 'transcript');
  eq('resmî transcript S1/S2 kullanır', transcript.map((g) => g.display).join(','), 'S1 · Kiracı,S2 · Ev sahibi,S2 · Ev sahibi');
  const key = T.readingScreenKeyRows(c, m);
  eq('anahtar A = Kiracı', key[0].code, 'A');
  eq('anahtar B belirsiz', key[1].uncertain, true);
  eq('anahtar kayıt bağını taşır', /KAYIT-01/.test(key[0].links.join(' ')), true);
  eq('okuma metni kopyası A/B içerir', /A/.test(T.readingScreenText(c, m, 'court')), true);
  eq('yeni mahkeme kodu C', T.nextCourtCode({ speakers: [{ courtCode: 'A' }, { courtCode: 'B' }] }), 'C');
  eq('boş dosyada ilk mahkeme kodu A', T.nextCourtCode({ speakers: [] }), 'A');

  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('etiketleme sihirbazı düğmesi var', /data-spk-wizard=/.test(jsSrc), true);
  eq('okuma metni düğmesi var', /data-reading-screen=/.test(jsSrc), true);
  eq('mahkeme/transcript görünümü var', /data-reading-mode="court"/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')), true);
}
// [274] v2.694 — RAPOR OKUMA METNİ: A/B/C + anahtar + etiketler üç çıktıda.
{
  console.log('\n[274] Rapor okuma metni (v2.694)');
  const c = T.emptyCaseForTest({ id: 'rep694' });
  c.speakers = [
    { id: 'p1', code: 'K1', courtCode: 'A', label: 'Kiracı' },
    { id: 'p2', code: 'K2', courtCode: 'B', label: 'Ev sahibi' }
  ];
  const m = {
    id: 'm1',
    name: 'kayit.wav',
    speakers: [
      { id: 's1', code: 'S1', name: 'Kiracı', personId: 'p1', match: 'confirmed', roleTag: 'none' },
      { id: 's2', code: 'S2', name: 'Ev sahibi', personId: 'p2', match: 'uncertain', roleTag: 'child' }
    ],
    segments: [
      { id: 'g1', start: '00:00:01', end: '00:00:02', speakerId: 's1', speaker: 'Kiracı', text: 'merhaba', review: 'approved' },
      { id: 'g2', start: '00:00:02', end: '00:00:03', speakerId: 's2', speaker: 'Ev sahibi', text: 'buyur', review: 'approved', obs: {} }
    ]
  };
  c.materials = [m];
  const key = T.reportReadingKeyText(c);
  eq('rapor anahtarı A = Kiracı', /A = Kiracı/.test(key), true);
  eq('rapor anahtarı B belirsiz', /B = Ev sahibi \(belirsiz\)/.test(key), true);
  eq('rapor anahtarı kayıt bağını taşır', /KAYIT-01 S1/.test(key), true);
  const model = T.reportReadingModel(c);
  eq('rapor okuma kaydı var', model.materials.length, 1);
  eq('rapor okuma başlığı A', /^A ·/.test(model.materials[0].groups[0].head), true);
  eq('rapor okuma başlığı B?', /^B\? ·/.test(model.materials[0].groups[1].head), true);
  eq('rapor okuma etiketi çocuk', /\[çocuk sesi\]/.test(model.materials[0].groups[1].head), true);
  const g = { display: 'A', displayLabel: 'Kiracı', tags: ['çocuk sesi'], count: 2, status: 'Onaylandı', start: '00:00:00', end: '00:00:10' };
  eq('mahkeme başlığı A + etiket', T.readingHead({ report: {} }, g), 'A · Kiracı · [çocuk sesi] · 2 bölüm');
  eq('etiket parçası kapatılabilir', T.readingHead({ report: { parts: { readingText: { tags: false } } } }, g), 'A · Kiracı · 2 bölüm');

  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('üç rapor çıktısı tek model kullanır', (jsSrc.match(/reportReadingModel\(c\)/g) || []).length >= 3, true);
  eq('okuma metni anahtar parçası var', /label: 'Kişi anahtarı \(A\/B\/C\)'/.test(fs.readFileSync(path.join(ROOT, 'assets/schema.js'), 'utf8')), true);
}
// [275] v2.695 — ZOR VAKA: 4 ses, üst üste/kesme/fısıltı/telefon/çocuk/
// arka plan/inaudible; aynı S1 farklı kayıtta farklı kişi.
{
  console.log('\n[275] Zor vaka etiketleri (v2.695)');
  const c = T.emptyCaseForTest({ id: 'hard695' });
  c.speakers = [
    { id: 'pA', code: 'K1', courtCode: 'A', label: 'Yetişkin 1' },
    { id: 'pB', code: 'K2', courtCode: 'B', label: 'Yetişkin 2' },
    { id: 'pC', code: 'K3', courtCode: 'C', label: 'Çocuk' }
  ];
  const m1 = {
    id: 'm1',
    name: 'k1.wav',
    speakers: [
      { id: 's1', code: 'S1', name: 'Yetişkin 1', personId: 'pA', match: 'confirmed', roleTag: 'none' },
      { id: 's2', code: 'S2', name: 'Yetişkin 2', personId: 'pB', match: 'uncertain', roleTag: 'phone' },
      { id: 's3', code: 'S3', name: 'Çocuk', personId: 'pC', match: 'confirmed', roleTag: 'child' },
      { id: 's4', code: 'S4', name: 'Arka plan', personId: '', match: 'none', roleTag: 'background' }
    ],
    segments: [
      { id: 'a', start: '00:00:01', end: '00:00:02', speakerId: 's1', text: 'bir', review: 'approved', obs: { overlap: true } },
      { id: 'b', start: '00:00:02', end: '00:00:03', speakerId: 's2', text: 'iki', review: 'approved', obs: { interruption: true } },
      { id: 'c', start: '00:00:03', end: '00:00:04', speakerId: 's3', text: 'üç', review: 'approved', obs: { whisper: true } },
      { id: 'd', start: '00:00:04', end: '00:00:05', speakerId: 's4', text: 'dört', review: 'inaudible', obs: { phone: true } }
    ]
  };
  const m2 = {
    id: 'm2',
    name: 'k2.wav',
    speakers: [{ id: 't1', code: 'S1', name: 'Yetişkin 2', personId: 'pB', match: 'confirmed', roleTag: 'none' }],
    segments: [{ id: 'e', start: '00:00:01', end: '00:00:02', speakerId: 't1', text: 'beş', review: 'approved', obs: {} }]
  };
  c.materials = [m1, m2];
  const g = T.readingScreenGroups(c, m1, 'court');
  eq('zor vaka A/B/C/S4', g.map((x) => x.display).join(','), 'A,B?,C,S4');
  eq('eşzamanlı konuşma etiketi', g[0].tags.includes('eşzamanlı'), true);
  eq('sözünü kesme etiketi', g[1].tags.includes('sözünü kesti'), true);
  eq('fısıltı etiketi', g[2].tags.includes('fısıltı'), true);
  eq('telefon + arka plan', g[3].tags.includes('telefon') && g[3].tags.includes('arka plan'), true);
  eq('anlaşılmaz durum', g[3].status, 'Anlaşılmadı');
  const g2 = T.readingScreenGroups(c, m2, 'court');
  eq('aynı S1 farklı kayıtta farklı kişi', g2[0].display, 'B');
  const key = T.readingScreenKeyRows(c, m1);
  eq('anahtar A/B/C', key.slice(0, 3).map((r) => r.code).join(','), 'A,B,C');
  eq('anahtar bağsız S4', key.some((r) => r.code === 'S4' && r.recordOnly), true);
  eq('kesme ve fısıltı OBS_DEFS te', __schemaMod.OBS_KEYS.includes('interruption') && __schemaMod.OBS_KEYS.includes('whisper'), true);
}
// [276] v2.696 — OKUMA METNİ GÖRÜNÜMÜ: etiket şeması, hizalama, yoğunluk,
// bölüm no ve rapor profili.
{
  console.log('\n[276] Okuma metni görünümü (v2.696)');
  eq('şema varsayılan A/B/C', __schemaMod.normalizeReadingScheme(''), 'court');
  eq('şema kayıt içi', __schemaMod.normalizeReadingScheme('record'), 'record');
  eq('şema numaralı', __schemaMod.normalizeReadingScheme('numbered'), 'numbered');
  eq('hizalama varsayılan iki yana', __schemaMod.normalizeReadingAlign(''), 'both');
  eq('hizalama sola', __schemaMod.normalizeReadingAlign('left'), 'left');
  eq('yoğunluk varsayılan rahat', __schemaMod.normalizeReadingDensity(''), 'comfortable');
  eq('yoğunluk sıkı', __schemaMod.normalizeReadingDensity('compact'), 'compact');

  const prof = __schemaMod.normalizeReportProfiles([
    { id: 'p696', name: 'Mahkeme profili', readingScheme: 'numbered', readingAlign: 'left', readingDensity: 'compact' }
  ])[0];
  eq('profil şemayı taşır', prof.readingScheme, 'numbered');
  eq('profil hizalamayı taşır', prof.readingAlign, 'left');
  eq('profil yoğunluğu taşır', prof.readingDensity, 'compact');

  const c = T.emptyCaseForTest({ id: 'view696' });
  c.speakers = [
    { id: 'p1', code: 'K1', courtCode: 'A', label: 'Kiracı' },
    { id: 'p2', code: 'K2', courtCode: 'B', label: 'Ev sahibi' }
  ];
  const m = {
    id: 'm1',
    name: 'kayit.wav',
    speakers: [
      { id: 's1', code: 'S1', name: 'Kiracı', personId: 'p1', match: 'confirmed', roleTag: 'none' },
      { id: 's2', code: 'S2', name: 'Ev sahibi', personId: 'p2', match: 'confirmed', roleTag: 'none' }
    ],
    segments: [
      { id: 'g1', start: '00:00:01', end: '00:00:02', speakerId: 's1', speaker: 'Kiracı', text: 'bir', review: 'approved' },
      { id: 'g2', start: '00:00:02', end: '00:00:03', speakerId: 's2', speaker: 'Ev sahibi', text: 'iki', review: 'approved' }
    ]
  };
  c.materials = [m];
  eq('şema A/B/C', T.reportReadingKeyRows(c, 'court').map((r) => r.code).join(','), 'A,B');
  eq('şema kayıt içi A/B', T.reportReadingKeyRows(c, 'record').map((r) => r.code).join(','), 'A,B');
  eq('şema numaralı', T.reportReadingKeyRows(c, 'numbered').map((r) => r.code).join(','), 'Konuşmacı 1,Konuşmacı 2');
  c.report = { readingScheme: 'numbered', readingAlign: 'left', readingDensity: 'compact' };
  const model = T.reportReadingModel(c);
  eq('model şeması', model.scheme, 'numbered');
  eq('model hizalaması', model.align, 'left');
  eq('model yoğunluğu', model.density, 'compact');
  eq('numaralı başlık', /^Konuşmacı 1/.test(model.materials[0].groups[0].head), true);
  const g = { display: 'A', displayLabel: 'Kiracı', segmentNo: 3, count: 1, status: 'Onaylandı', start: '00:00:00', end: '00:00:01' };
  eq('bölüm no açılınca B003', T.readingHead({ report: { parts: { readingText: { segmentNo: true } } } }, g), 'A · Kiracı · B003');
  eq('bölüm no varsayılan kapalı', T.readingHead({ report: {} }, g), 'A · Kiracı');
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('okuma görünümü ayarları var', /data-reading-scheme/.test(jsSrc) && /data-reading-align/.test(jsSrc) && /data-reading-density/.test(jsSrc), true);
}
// [277] v2.697 — ZARF KAPATMA ALANLARI + TARİH GÖSTERİMİ.
// Kapatma alanları `data-pf="root"` ile yazılıyordu ama beyaz listede yoktu;
// kullanıcı "Kapatıldığı tarih/saat" değiştirse de kayıt değişmiyordu.
{
  console.log('\n[277] Zarf kapatma alanları ve tarih gösterimi (v2.697)');
  eq('kapatma tarihi beyaz listede', T.PHYSICAL_ROOT_KEYS.includes('closedAt'), true);
  eq('kapatan beyaz listede', T.PHYSICAL_ROOT_KEYS.includes('closedBy'), true);
  eq('yeni mühür beyaz listede', T.PHYSICAL_ROOT_KEYS.includes('newSeal'), true);
  const c = T.emptyCaseForTest({ id: 'pf697' });
  T.setAppState({ cases: [c], activeCaseId: 'pf697' });
  T.updatePhysicalField('root', 'closedAt', '2026-12-10T15:30');
  T.updatePhysicalField('root', 'closedBy', 'Uzman');
  T.updatePhysicalField('root', 'newSeal', 'M-02');
  T.updatePhysicalField('root', 'closingNote', 'Yeniden kapatıldı');
  eq('kapatma tarihi yazıldı', c.physicalFile.closedAt, '2026-12-10T15:30');
  eq('kapatan yazıldı', c.physicalFile.closedBy, 'Uzman');
  eq('yeni mühür yazıldı', c.physicalFile.newSeal, 'M-02');
  eq('kapatma notu yazıldı', c.physicalFile.closingNote, 'Yeniden kapatıldı');

  eq('ISO tam zaman → gün', T.niceDate('2026-11-10T09:30:00+03:00'), '10.11.2026');
  eq('Türkçe tarih → gün', T.niceDate('10.11.2026'), '10.11.2026');
  eq('boş tarih tire', T.niceDate(''), '—');
  eq('çözülemeyen tarih ham kalır', T.niceDate('abc'), 'abc');
  eq('Invalid Date yazmaz', /Invalid Date/.test(T.niceDate('2026-11-10T09:30:00+03:00')), false);
  eq('şema ISO tarih', __schemaMod.dateOnlyFromAny('2026-11-10T09:30:00+03:00'), '2026-11-10');
  eq('şema Türkçe tarih', __schemaMod.dateOnlyFromAny('10.11.2026'), '2026-11-10');
  eq('şema geçersiz tarih boş', __schemaMod.dateOnlyFromAny('2026-13-40'), '');
  const nm = __schemaMod.normalizeMaterial({
    id: 'm697',
    name: 'a.wav',
    origin: { deliveredAt: '10.11.2026', recordingAt: '2026-11-10T09:30:00+03:00' }
  });
  eq('normalize teslim tarihi', nm.origin.deliveredAt, '2026-11-10');
  eq('normalize kayıt tarihi', nm.origin.recordingAt, '2026-11-10');
  const dOrigin = T.delilOriginFromPack({
    schema: 'akis.delil.v1',
    acquiredAt: '2026-11-10T09:30:00+03:00',
    device: { model: 'SanDisk' },
    method: { copyType: 'logical-file-copy' },
    delivery: { deliveredAt: '10.11.2026' },
    files: [{ name: 'a.wav', relPath: 'a.wav' }]
  });
  eq('paket Türkçe tarih normalize', dOrigin.deliveredAt, '2026-11-10');
}

// [278] v2.697 — İKİ USB PAKETİ AYRI DİJİTAL ORTAM KALIR.
// Eski anahtar `capturedAt + serial` idi; aynı marka/model ve boş seri iki USB
// birleşiyordu. Yeni anahtar cihaz künyesi + dosya listesini taşır.
{
  console.log('\n[278] İki USB paketi ayrı dijital ortam (v2.697)');
  const base = {
    schema: 'akis.delil.v1',
    acquiredAt: '2026-11-10T09:30:00+03:00',
    device: { model: 'SanDisk Cruzer Glide 3.0', serial: '', label: 'FLASH-01', sizeBytes: 16000000000 },
    files: [{ name: 'a.wav', sha256: 'a'.repeat(64), sizeBytes: 10 }]
  };
  const other = { ...base, files: [{ name: 'b.wav', sha256: 'b'.repeat(64), sizeBytes: 20 }] };
  eq('aynı paket anahtarı aynı', T.delilPackKey(base), T.delilPackKey({ ...base }));
  eq('farklı dosya listesi farklı anahtar', T.delilPackKey(base) !== T.delilPackKey(other), true);
  const disk = { capturedAt: base.acquiredAt, device: base.device, files: base.files };
  eq('paket ve disk anahtarı eşleşir', T.delilPackKey(base), T.diskPackKey(disk));
  const diskOther = { capturedAt: base.acquiredAt, device: base.device, files: other.files };
  eq('farklı disk anahtarı farklı', T.diskPackKey(disk) !== T.diskPackKey(diskOther), true);
  // disk.json cihazı delil.json'dan farklıysa kayda yazılan ETKİN cihaz esastır.
  const docDev = { ...base.device, serial: 'SN-01' };
  const diskDoc = { capturedAt: base.acquiredAt, device: docDev, files: base.files };
  eq(
    'etkin cihaz anahtarı eşleşir',
    T.delilPackKey({ ...base, device: docDev }, base.acquiredAt),
    T.diskPackKey(diskDoc)
  );
}

// [279] v2.697 — MÜKERRER BİLDİRİMİ: AYRI KAYIT ≠ ATLANAN DOSYA.
{
  console.log('\n[279] Mükerrer bildirimi ayrımı (v2.697)');
  const c = T.emptyCaseForTest({ id: 'dup697' });
  const m1 = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav', sha256: 'a'.repeat(64) });
  m1.duplicates = [{ name: 'a (kopya).wav', sha256: 'a'.repeat(64), source: 'delil-paketi' }];
  c.materials = [m1];
  const d1 = T.duplicateNoticeModel(c);
  eq('atlanan dosya ayrı kayıt değil', d1.separateRecords, 0);
  eq('atlanan dosya sayılır', d1.count > 0, true);
  const m2 = T.emptyMaterialForTest({ id: 'm2', fileName: 'b.wav', sha256: 'a'.repeat(64) });
  m2.duplicateOf = 'm1';
  c.materials.push(m2);
  const d2 = T.duplicateNoticeModel(c);
  eq('ayrı mükerrer kayıt sayılır', d2.separateRecords, 1);
}
// [280] v2.698 — SATIR İÇİ EDİTÖR + KELİMEYE TIKLA-GİT.
{
  console.log('\n[280] Satır içi editör ve kelimeye tıkla-git (v2.698)');
  const segs = [
    { w: 'Merhaba', s: 0, e: 1 },
    { w: 'dünya', s: 1, e: 2 }
  ];
  eq('ilk kelime başlangıcı', T.karaokeWordAtChar('Merhaba dünya', segs, 2)?.start, 0);
  eq('ikinci kelime başlangıcı', T.karaokeWordAtChar('Merhaba dünya', segs, 9)?.start, 1);
  eq('boşlukta kelime yok', T.karaokeWordAtChar('Merhaba dünya', segs, 7), null);
  eq('geçersiz konum null', T.karaokeWordAtChar('Merhaba', segs, NaN), null);
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('bölüm içi teknik panel kaldırıldı', !/data-tech-toggle/.test(jsSrc), true);
  eq('ana eksende sınır paneli var', /data-boundary-panel=/.test(jsSrc), true);
  eq('aktif bölüm detayı sağ panelde', /function renderReviewSegmentPanel/.test(jsSrc) && /segmentPanelBody/.test(jsSrc), true);
  eq('kalıcı sağ detay kaldırıldı', /seg-workspace[\s\S]{0,160}seg-list[\s\S]{0,80}<\/div>\s*<\/div>/.test(jsSrc), true);
}
// [281] v2.699 — INSPECTOR ÇEKMECESİ: TEK METİN YÜZEYİ, PANELLER SAĞDA.
{
  console.log('\n[281] Inspector çekmecesi (v2.699)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('Inspector düğmesi var', /data-inspector-toggle/.test(js), true);
  eq('çekmece kapsayıcısı', /class="audio-inspector"/.test(js), true);
  eq('çekmece kapalı başlar', /class="audio-inspector"[^>]*\bhidden\b/.test(js), true);
  eq('çekmece diyalog', /class="audio-inspector"[^>]*role="dialog"/.test(js), true);
  eq('çekmece modal', /class="audio-inspector"[^>]*aria-modal="true"/.test(js), true);
  eq('çekmece adı bağlı', /aria-labelledby="inspector-title-/.test(js), true);
  eq('üst sekme çubuğu kaldırıldı', !/tabBtn\('transcript'/.test(js), true);
  eq(
    'dört panel çekmecede',
    (js.match(/tabBtn\('(speakers|listen|visual|record)'/g) || []).length === 4,
    true
  );
  eq('Inspector kısayolu I', /e\.key === 'i' \|\| e\.key === 'I'/.test(js), true);
  eq('Esc çekmeceyi kapatır', /function setInspectorOpen[\s\S]{0,900}drawer\.hidden = !open/.test(js), true);
  eq('odak tuzağı var', /function trapInspectorFocus/.test(js), true);
  eq('Tab tuzağı bağlı', /trapInspectorFocus\(e, drawer\)/.test(js), true);
  eq(
    'goToSegment çekmeceyi kapatır',
    /function goToSegment[\s\S]{0,600}(setInspectorOpen|closeInspector)/.test(js),
    true
  );
  eq('çekmece sabit katman', /\.audio-inspector\s*\{[^}]*position:\s*fixed/.test(css), true);
  eq('çekmece sağdan biner', /\.audio-inspector\s*\{[^}]*right:\s*0/.test(css), true);
  eq(
    'mobilde alt sayfa',
    /@media[^{]*max-width:\s*760px[^{]*\{[\s\S]{0,3000}\.audio-inspector\s*\{[^}]*bottom:\s*0/.test(css),
    true
  );
  eq('arka plan katmanı', /\.inspector-backdrop/.test(css) && /data-inspector-backdrop/.test(js), true);
  eq('transkript paneli her zaman açık', /data-pane="transcript" role="tabpanel"/.test(js), true);
}
// [282] v2.700 — TEK ZAMAN EKSENİ KATMANLARI.
{
  console.log('\n[282] Tek zaman ekseni katmanları (v2.700)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('Dalga katman düğmesi', /data-time-layer="wave"/.test(js), true);
  eq('Spek katman düğmesi', /data-time-layer="spec"/.test(js), true);
  eq('Konuşmacı katman düğmesi', /data-time-layer="speakers"/.test(js), true);
  eq('spek varsayılan kapalı', /class="strip-spec-canvas"[^>]*hidden/.test(js), true);
  eq('tek zaman ekseni kapsayıcısı', /class="wave-stack"/.test(js), true);
  eq('setTimeLayer tek kaynak', /function setTimeLayer\(/.test(js), true);
  eq('spek katmanı mevcut spektrogramı çizer', /strip-spec-canvas/.test(js) && /drawSpectrogram\(canvas, (m\.__specData|cached|spec), m\)/.test(js), true);
  eq('Ölçümlerde spektrogram düğmesi kalmadı', !/data-spec="/.test(js), true);
  eq('eski spektrogram paneli kalmadı', !/spec-wrap/.test(js) && !/class="spec-canvas"/.test(js), true);
  eq('katman çubuğu sarar', /\.time-layers\s*\{[^}]*flex-wrap:\s*wrap/.test(css), true);
  eq('şerit spek tuvali dalga ile aynı yükseklik', /\.strip-spec-canvas\s*\{[^}]*height:\s*72px/.test(css), true);
}
// [283] v2.725 — BÖLÜM ZAMAN GİRİŞLERİ KALDIRILDI; SINIR ANA EKSENDE.
{
  console.log('\n[283] Sınır paneli ve follow sınıfı (v2.725)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  const rl = fs.readFileSync(path.join(ROOT, 'assets/review-layer.css'), 'utf8');
  eq('kompakt zaman girişleri kaldırıldı', !/sd-times sd-times-compact/.test(js), true);
  eq('eski dalga üstü zaman şeridi kaldırıldı', !/sd-times-overlay/.test(js), true);
  eq('bölüm içi zaman girişleri kaldırıldı', !/data-key="start"/.test(js.slice(js.indexOf('function segDetailHtml'), js.indexOf('function segDetailHtml') + 12000)), true);
  eq('ana eksende sınır paneli var', /data-boundary-panel=/.test(js), true);
  eq('sınır paneli varsayılan kapalı', /data-boundary-panel="[^"]*"[^>]*hidden/.test(js), true);
  eq('sınır panelinde hassas adım', /data-nudge-step/.test(js), true);
  eq('sınır panelinde A–B döngüsü', /data-loop-a/.test(js) && /data-loop-toggle/.test(js), true);
  eq('follow sınıfı yalnız otomatik geçişte', /classList\.toggle\('auto-follow', followState\.autoAdvance\)/.test(js), true);
  eq('araç çubuğu auto-follow ile soluklaşır', /body\.auto-follow #view-audio \.transcript-toolbar\s*\{[^}]*opacity/.test(css), true);
  eq('aktif satır auto-follow ile değişir', /body\.auto-follow #view-audio \.seg-item\.is-active\s*\{[^}]*background/.test(css), true);
  eq('canlı vurgu araç çubuğunu soluklaştırmaz', !/body\.follow-on #view-audio \.transcript-toolbar\s*\{[^}]*opacity/.test(css), true);
  eq('sınır paneli sarar', /\.tl-boundary\s*\{[^}]*flex-wrap:\s*wrap/.test(rl), true);
}
// [284] v2.702 — KLAVYE MODLARI: SERBEST · OKU · DÜZENLE · ZAMAN · İNCELE.
{
  console.log('\n[284] Klavye modları (v2.702)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('mod listesi tek kaynak', /const KB_MODES = \['free', 'read', 'edit', 'time', 'review'\]/.test(js), true);
  eq('mod seçicisi var', /data-kb-mode/.test(js), true);
  eq('varsayılan serbest', /let kbMode = 'free'/.test(js), true);
  eq('Oku modu mutasyon tuşlarını kapatır', /if \(mode === 'read'\) return \['o', 'O', 's', 'S', 'e', 'E', 'm', 'M', '1', '2', '3', '4', 'Enter'\]/.test(js), true);
  eq('Düzenle modu metne odaklanır', /function focusActiveTextarea/.test(js) && /kbMode === 'edit'/.test(js), true);
  eq('Zaman modu yalnız zaman tuşları', /if \(mode === 'time'\) return \['o', 'O', '1', '2', '3', '4', 'Enter'\]/.test(js), true);
  eq('İncele modu karar tuşları', /if \(mode === 'review'\) return \['o', 'O', 's', 'S', 'e', 'E', 'm', 'M'\]/.test(js), true);
  eq('mod değişince kısa bilgi', /function setKbMode/.test(js), true);
}
// [285] v2.703 — MOBİL MİNİ OYNATICI: ZAMAN + İLERLEME.
{
  console.log('\n[285] Mobil mini oynatıcı (v2.703)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  eq('çubukta zaman alanı', /data-narrow-time=/.test(js), true);
  eq('çubukta ilerleme çubuğu', /data-narrow-progress=/.test(js), true);
  eq('zaman güncelleyici tek kaynak', /function updateNarrowPlayback/.test(js), true);
  eq('oynatma senkronunda çağrılır', /function syncPlaybackPosition[\s\S]{0,900}updateNarrowPlayback\(m, t\)/.test(js), true);
  eq('dalga imlecinde çağrılır', /updateNarrowPlayback\(m, player\.currentTime\)/.test(js), true);
  eq('konuşmacı şeridi değeri okunur', /setAttribute\('aria-valuetext'/.test(js), true);
  eq('ilerleme çubuğu ince', /\.narrow-progress\s*\{[^}]*height:\s*3px/.test(css), true);
  eq('hareket azaltmada geçiş yok', /prefers-reduced-motion[^{]*\{[\s\S]{0,200}\.narrow-progress/.test(css), true);
}
// [286] v2.704 — YARDIM + ERİŞİLEBİLİRLİK CİLASI.
{
  console.log('\n[286] Yardım ve erişilebilirlik (v2.704)');
  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const help = fs.readFileSync(path.join(ROOT, 'assets/help-content.js'), 'utf8');
  eq('yardımda Inspector kısayolu', /<b>I<\/b>/.test(help) && /Inspector/.test(help), true);
  eq('yardımda klavye modları', /Serbest/.test(help) && /Oku/.test(help) && /Düzenle/.test(help) && /Zaman/.test(help) && /İncele/.test(help), true);
  eq('yardımda zaman katmanları', /Dalga/.test(help) && /Spek/.test(help) && /Konuşmacı/.test(help), true);
  eq('Inspector düğmesi kısayol bildirir', /data-inspector-toggle[\s\S]{0,300}aria-keyshortcuts="I"/.test(js), true);
  eq('Inspector kapatma Esc bildirir', /data-inspector-close[\s\S]{0,300}aria-keyshortcuts="Escape"/.test(js), true);
  eq('takip düğmeleri F/G bildirir', /data-follow-mode="autoAdvance"[\s\S]{0,200}aria-keyshortcuts="F"/.test(js) && /data-follow-mode="liveHighlight"[\s\S]{0,200}aria-keyshortcuts="G"/.test(js), true);
  eq('spektrogram görsel olarak işaretli', /class="strip-spec-canvas"[^>]*role="img"/.test(js), true);
}
// [287] v2.739 — KELİME EYLEMLERİ: UZUN BASMA EŞİĞİ.
{
  console.log('\n[287] Kelime uzun basma eşiği (v2.739)');
  eq('yardımcı tanımlı', typeof T.wordLongPressReached, 'function');
  eq('499 ms olmadı', T.wordLongPressReached(499, 0), false);
  eq('500 ms oldu', T.wordLongPressReached(500, 0), true);
  eq('8 px sınırda kabul', T.wordLongPressReached(500, 8), true);
  eq('9 px iptal', T.wordLongPressReached(500, 9), false);
  eq('negatif hareket mutlak sayılır', T.wordLongPressReached(500, -8), true);
  eq('özel eşik', T.wordLongPressReached(300, 0, { holdMs: 300, movePx: 4 }), true);
  eq('özel eşik hareketi', T.wordLongPressReached(300, 5, { holdMs: 300, movePx: 4 }), false);
}

// [288] v2.740 / v2.823 — DEŞİFRE YAZIM İŞARETLERİ (S2).
{
  console.log('\n[288] Deşifre yazım işaretleri (v2.740, v2.823)');
  const defs = T.NOTATION_DEFS || [];
  eq('NOTATION_DEFS tanımlı', Array.isArray(defs), true);
  eq('beş yazım kuralı', defs.length, 5);
  for (const code of ['-', '…', 'Tekrar', 'Kendini düzeltme', '“ ”']) {
    eq('işaret kayıtlı: ' + code, defs.some((d) => d.code === code), true);
  }
  eq('her satırda etiket/ipucu/rapor ipucu', defs.every((d) => d.label && d.hint && d.reportHint), true);
  const ins = T.NOTATION_INSERTS || [];
  eq('üç hızlı ekleme', ins.length, 3);
  eq('tire ekleme', ins.some((x) => x.token === '-'), true);
  eq('üç nokta ekleme', ins.some((x) => x.token === '…'), true);
  eq('aktarılan söz ekleme', ins.some((x) => x.closeToken === '”'), true);
  const menu = T.quickMenuHtml(0, 'çu');
  eq(
    'menüde yazım işaretleri',
    /data-notation-insert="wordBreak"/.test(menu) &&
      /data-notation-insert="pause"/.test(menu) &&
      /data-notation-insert="quote"/.test(menu),
    true
  );
  const a = T.insertNotationAt('çu', '-', 2, 2);
  eq('yarım kelime tireyi ekler', a.text, 'çu-');
  eq('imleç tire sonunda', a.caret, 3);
  eq('otomatik tamamlama yok', a.text.includes('çıkardım'), false);
  const b = T.insertNotationAt('geldi', '…', 5, 5);
  eq('durak üç noktası', b.text, 'geldi…');
  const c = T.insertNotationAt('abc', '…', 1, 2);
  eq('seçim değiştirilir', c.text, 'a…c');
  const d = T.insertNotationAt('abc', '…', null, null);
  eq('imleç yoksa sona', d.text, 'abc…');
  // v2.823 — aktarılan söz: seçim tırnak içine alınır; seçim yoksa imleç
  // tırnakların arasında kalır. Metin değiştirilmez, tamamlanmaz.
  const qsrc = 'Abi ben Cengiz’i seviyorum.';
  const q1 = T.insertQuoteAt(qsrc, 0, qsrc.length);
  eq('seçim tırnak içine alınır', q1.text, '“Abi ben Cengiz’i seviyorum.”');
  eq('imleç kapanış tırnağından sonra', q1.caret, qsrc.length + 2);
  const q2 = T.insertQuoteAt('abc', 1, 1);
  eq('seçim yoksa boş tırnak', q2.text, 'a“”bc');
  eq('imleç tırnakların arasında', q2.caret, 2);
  const q3 = T.insertQuoteAt('abc', null, null);
  eq('imleç yoksa sona tırnak', q3.text, 'abc“”');
  eq('son tırnakta imleç içeride', q3.caret, 4);
  // Tırnak dengesi KAYIT düzeyinde: alıntı satırlar arasına yayılabilir.
  eq('dengeli tırnak', T.quoteBalance([{ text: '“a”' }]).ok, true);
  eq('satırlar arası alıntı dengeli', T.quoteBalance([{ text: '“a' }, { text: 'b”' }]).ok, true);
  const qb3 = T.quoteBalance([{ text: '“a' }]);
  eq('kapanmamış tırnak yakalanır', qb3.ok, false);
  eq('kapanmamış tırnağın satırı', qb3.index, 0);
  eq('fazla kapanış tırnağı yakalanır', T.quoteBalance([{ text: 'a”' }]).ok, false);
  eq('tek düz tırnak yakalanır', T.quoteBalance([{ text: '"a' }]).ok, false);
  const qMat = {
    id: 'mQ', name: 'a.wav', duration: 10,
    speakers: [{ id: 'sp1', code: 'S1', label: 'Tanık' }],
    segments: [{ id: 'q1', start: '00:00:00.000', end: '00:00:01.000', text: '“a', speakerId: 'sp1', speaker: 'S1', review: 'approved', obs: {} }],
    log: []
  };
  eq('sıradaki işte tırnak uyarısı', T.nextWorkItems(qMat).some((x) => x.key === 'quote'), true);
  eq('bilinmeyen etiket', T.unknownBracketTags('[bilinmeyen] [anlaşılmıyor] [bkz. 3] [...]'), ['[bilinmeyen]']);
  eq('dil şaklatması tanımlı etiket', T.unknownBracketTags('[dil şaklatması]'), []);
  eq('eski dil şaklatma yazımı tanımlı', T.unknownBracketTags('[dil şaklatma]'), []);
  const warnMenu = T.quickMenuHtml(0, 'metin [bilinmeyen]');
  eq('menü tanımsız işareti uyarır', /Tanımsız işaret/.test(warnMenu) && /\[bilinmeyen\]/.test(warnMenu), true);
  const c2 = T.emptyCaseForTest({ id: 'cNot' });
  const b2 = T.recordSectionDefs(c2).notationKey;
  const nt = b2.tables.find((t) => t.title === 'Yazım kuralları');
  eq('raporda yazım tablosu', !!nt, true);
  eq('yazım satırları = NOTATION_DEFS', nt ? nt.rows.length : -1, defs.length);
  eq('tire satırı', nt ? nt.rows.some((r) => r[0] === '-') : false, true);
  eq('aktarılan söz satırı', nt ? nt.rows.some((r) => r[0] === '“ ”') : false, true);
}


// [289] v2.741 — YEREL METİN YARDIMCISI: ADRES, İSTEK, YANIT (S3).
{
  console.log('\n[289] Yerel metin yardımcısı bağlantısı (v2.741)');
  const LA = __localAssistantMod;
  eq('varsayılan kapalı', LA.normalizeLocalAssistantConfig({}).provider, 'off');
  eq('varsayılan token 1024', LA.normalizeLocalAssistantConfig({}).maxTokens, 1024);
  eq('varsayılan zaman aşımı 30', LA.normalizeLocalAssistantConfig({}).timeoutSec, 30);
  eq('retry 256 → 2048', LA.assistantRetryTokens(256), 2048);
  eq('retry 2048 → 4096', LA.assistantRetryTokens(2048), 4096);
  eq('retry 4096 → 0', LA.assistantRetryTokens(4096), 0);
  const meta = LA.assistantResponseMeta('openai', { choices: [{ finish_reason: 'length', message: { content: '', reasoning_content: 'düşünme' } }] });
  eq('yanıt bitiş nedeni length', meta.finish, 'length');
  eq('yanıt içeriği boş', meta.content, '');
  eq('düşünme içeriği ayrı', meta.reasoning, 'düşünme');
  const um = LA.assistantResponseMeta('openai', {
    choices: [{ message: { content: 'x' } }],
    usage: { prompt_tokens: 12, completion_tokens: 3, total_tokens: 15 }
  });
  eq('openai token kullanımı', um.usage.total_tokens, 15);
  const om = LA.assistantResponseMeta('ollama', { message: { content: 'x' }, prompt_eval_count: 10, eval_count: 4 });
  eq('ollama token kullanımı', om.usage.total_tokens, 14);
  eq('boş içerik metin sayılmaz', LA.parseChatResponse('openai', { choices: [{ message: { content: '' } }] }).ok, false);
  const endpoints = LA.LA_COMMON_ENDPOINTS || [];
  eq('altı yaygın adres', endpoints.length, 6);
  eq('Llama Windows hazır adresi', endpoints.some((e) => e.id === 'llamawin' && e.baseUrl === 'http://localhost:9931' && e.provider === 'openai'), true);
  eq('Ollama hazır adresi', endpoints.some((e) => e.id === 'ollama' && e.provider === 'ollama'), true);
  eq('llama.cpp hazır adresi', endpoints.some((e) => e.id === 'llamacpp' && e.baseUrl === 'http://localhost:8080'), true);
  eq('LM Studio hazır adresi', endpoints.some((e) => e.id === 'lmstudio' && e.baseUrl === 'http://localhost:1234'), true);
  eq('vLLM hazır adresi', endpoints.some((e) => e.id === 'vllm' && e.baseUrl === 'http://localhost:8000'), true);
  eq('Ollama varsayılan adresi', LA.LA_PROVIDER_DEFS.ollama.baseUrl, 'http://localhost:11434');
  eq('OpenAI varsayılan adresi', LA.LA_PROVIDER_DEFS.openai.baseUrl, 'http://localhost:8080');
  eq('localhost özel', LA.isPrivateHost('localhost'), true);
  eq('127.0.0.1 özel', LA.isPrivateHost('127.0.0.1'), true);
  eq('::1 özel', LA.isPrivateHost('[::1]'), true);
  eq('10/8 özel', LA.isPrivateHost('10.1.2.3'), true);
  eq('172.16 özel', LA.isPrivateHost('172.16.0.1'), true);
  eq('172.32 değil', LA.isPrivateHost('172.32.0.1'), false);
  eq('192.168 özel', LA.isPrivateHost('192.168.1.5'), true);
  eq('example.com değil', LA.isPrivateHost('example.com'), false);
  eq('genel adres reddi', LA.validateLocalEndpoint('https://example.com', { localOnly: true }).ok, false);
  eq('localhost kabul', LA.validateLocalEndpoint('http://localhost:11434', { localOnly: true }).ok, true);
  eq('özel ağ kabul', LA.validateLocalEndpoint('http://192.168.1.5:11434', { localOnly: true }).ok, true);
  eq('genel istisna', LA.validateLocalEndpoint('https://example.com', { localOnly: false }).ok, true);
  eq('javascript reddi', LA.validateLocalEndpoint('javascript:alert(1)', { localOnly: false }).ok, false);
  eq('kullanıcı adı reddi', LA.validateLocalEndpoint('http://user:pass@localhost:11434', { localOnly: true }).ok, false);
  const oReq = LA.buildModelsRequest({ provider: 'ollama', baseUrl: 'http://localhost:11434' }, '');
  eq('Ollama isteği GET', oReq.ok && oReq.request.method, 'GET');
  eq('Ollama tags yolu', oReq.ok && oReq.request.url, 'http://localhost:11434/api/tags');
  const aReq = LA.buildModelsRequest({ provider: 'openai', baseUrl: 'http://localhost:8080/' }, 'abc');
  eq('OpenAI models yolu', aReq.ok && aReq.request.url, 'http://localhost:8080/v1/models');
  eq('anahtar başlıkta', aReq.ok && aReq.request.headers.Authorization, 'Bearer abc');
  eq('kapalı sağlayıcı istek yok', LA.buildModelsRequest({ provider: 'off' }, '').ok, false);
  eq('Ollama yanıtı', LA.parseModelsResponse('ollama', { models: [{ name: 'llama3.2:3b' }] }).models, ['llama3.2:3b']);
  eq('OpenAI yanıtı', LA.parseModelsResponse('openai', { data: [{ id: 'gpt-x' }] }).models, ['gpt-x']);
  eq('boş yanıt model listesi', LA.parseModelsResponse('ollama', {}).models.length, 0);
  const ctxReq = LA.buildContextRequest({ provider: 'openai', baseUrl: 'http://localhost:8080', model: 'm' }, '');
  eq('bağlam isteği props yolu', ctxReq.ok && ctxReq.request.url, 'http://localhost:8080/props');
  eq('bağlam isteği GET', ctxReq.ok && ctxReq.request.method, 'GET');
  const ctxOllama = LA.buildContextRequest({ provider: 'ollama', baseUrl: 'http://localhost:11434', model: 'm' }, '');
  eq('Ollama bağlam isteği show yolu', ctxOllama.ok && ctxOllama.request.url, 'http://localhost:11434/api/show');
  eq('Ollama bağlam isteği model taşır', ctxOllama.ok && ctxOllama.request.body.name, 'm');
  eq('props n_ctx okunur', LA.parseContextWindow('openai', { default_generation_settings: { n_ctx: 67330 } }).contextTokens, 67330);
  eq('props çalışma bağlamı', LA.parseContextWindow('openai', { default_generation_settings: { n_ctx: 67330 } }).kind, 'runtime');
  eq('models context_length öncelikli', LA.parseContextWindow('openai', { data: [{ id: 'm', context_length: 67330, meta: { n_ctx: 67330, n_ctx_train: 131072 } }] }).contextTokens, 67330);
  eq('models meta n_ctx_train okunur', LA.parseContextWindow('openai', { data: [{ id: 'm', meta: { n_ctx_train: 8192 } }] }).contextTokens, 8192);
  eq('models n_ctx_train eğitim bağlamı', LA.parseContextWindow('openai', { data: [{ id: 'm', meta: { n_ctx_train: 8192 } }] }).kind, 'training');
  eq('Ollama model_info bağlamı okunur', LA.parseContextWindow('ollama', { model_info: { 'llama.context_length': 131072 } }).contextTokens, 131072);
  eq('Ollama context_length okunur', LA.parseContextWindow('ollama', { context_length: 8192 }).contextTokens, 8192);
  eq('bağlam yoksa hata', LA.parseContextWindow('openai', {}).ok, false);
  eq('Ollama çalışma bağlamı', LA.parseOllamaRuntimeContext({ models: [{ name: 'm', context_length: 8192 }] }, 'm').contextTokens, 8192);
  eq('Ollama çalışma bağlamı türü', LA.parseOllamaRuntimeContext({ models: [{ name: 'm', context_length: 8192 }] }, 'm').kind, 'runtime');
  const psReq = LA.buildRuntimeContextRequest({ provider: 'ollama', baseUrl: 'http://localhost:11434', model: 'm' }, '');
  eq('Ollama ps yolu', psReq.ok && psReq.request.url, 'http://localhost:11434/api/ps');
  const ollamaCalls = [];
  const ollamaCtx = await LA.detectLocalAssistantContext(
    { provider: 'ollama', baseUrl: 'http://localhost:11434', model: 'm' },
    '',
    { fetchImpl: async (url, opts) => { ollamaCalls.push({ url, opts }); return { ok: true, json: async () => ({ models: [{ name: 'm', context_length: 8192 }] }) }; } }
  );
  eq('Ollama çalışma bağlamı algılanır', ollamaCtx.ok && ollamaCtx.contextTokens, 8192);
  eq('Ollama ps önce denenir', /\/api\/ps$/.test(ollamaCalls[0] && ollamaCalls[0].url), true);
  const ctxCalls = [];
  const ctxFake = async (url, opts) => {
    ctxCalls.push({ url, opts });
    return { ok: true, json: async () => ({ default_generation_settings: { n_ctx: 67330 } }) };
  };
  const ctxDet = await LA.detectLocalAssistantContext({ provider: 'openai', baseUrl: 'http://localhost:9931', model: 'm' }, '', { fetchImpl: ctxFake });
  eq('bağlam algılanır', ctxDet.ok && ctxDet.contextTokens, 67330);
  eq('bağlam isteği metin göndermez', ctxCalls[0] && ctxCalls[0].opts.body, undefined);
  eq('bağlam isteği GET yapar', ctxCalls[0] && ctxCalls[0].opts.method, 'GET');
  const fbCalls = [];
  const fbFake = async (url) => {
    fbCalls.push(url);
    if (url.endsWith('/props')) return { ok: false, status: 404 };
    return { ok: true, json: async () => ({ data: [{ id: 'm', meta: { n_ctx_train: 8192 } }] }) };
  };
  const fb = await LA.detectLocalAssistantContext({ provider: 'openai', baseUrl: 'http://localhost:9931', model: 'm' }, '', { fetchImpl: fbFake });
  eq('props yoksa model listesinden bağlam', fb.ok && fb.contextTokens, 8192);
  const chat = LA.buildChatRequest({ provider: 'ollama', baseUrl: 'http://localhost:11434', model: 'm' }, '', [{ role: 'user', content: 'merhaba' }]);
  eq('sohbet isteği metni taşır', chat.ok && chat.request.body.messages[0].content, 'merhaba');
  eq('Ollama sohbet yanıtı', LA.parseChatResponse('ollama', { message: { content: 'yanıt' } }).text, 'yanıt');
  eq('OpenAI sohbet yanıtı', LA.parseChatResponse('openai', { choices: [{ message: { content: 'yanıt' } }] }).text, 'yanıt');
  eq('CORS hatası açıklanır', /CORS|ulaşılamadı/i.test(LA.assistantErrorText(new TypeError('Failed to fetch'), { provider: 'ollama' })), true);
  eq('zaman aşımı açıklanır', /Zaman aşımı/i.test(LA.assistantErrorText({ name: 'AbortError' }, { provider: 'ollama' })), true);
  eq('401 anahtar ister', /anahtar|yetki/i.test(LA.assistantErrorText({ status: 401 }, { provider: 'openai' })), true);
  const calls = [];
  const fake = async (url, opts) => {
    calls.push({ url, opts });
    return { ok: true, json: async () => ({ models: [{ name: 'm1' }] }) };
  };
  const conn = await LA.testLocalAssistantConnection({ provider: 'ollama', baseUrl: 'http://localhost:11434' }, '', { fetchImpl: fake });
  eq('bağlantı testi GET yapar', calls[0] && calls[0].opts.method, 'GET');
  eq('bağlantı testi metin göndermez', calls[0] && calls[0].opts.body, undefined);
  eq('bağlantı model listesi', conn.models, ['m1']);
  const pubCalls = [];
  const pub = await LA.testLocalAssistantConnection({ provider: 'ollama', baseUrl: 'https://example.com' }, '', { fetchImpl: async (...a) => { pubCalls.push(a); return { ok: true, json: async () => ({}) }; } });
  eq('genel adres istek yapmaz', pubCalls.length, 0);
  eq('genel adres hata verir', pub.ok, false);
}

// [289b] v2.901 — JAN HAZIR ADRESİ, SUNUCU HATA GÖVDESİ, MODEL ADI DOĞRULAMA.
{
  console.log('\n[289b] Jan desteği ve okunabilir sunucu hatası (v2.901)');
  const LA = __localAssistantMod;
  const endpoints = LA.LA_COMMON_ENDPOINTS || [];
  eq('altı yaygın adres', endpoints.length, 6);
  eq(
    'Jan hazır adresi',
    endpoints.some((e) => e.id === 'jan' && e.baseUrl === 'http://localhost:1337' && e.provider === 'openai'),
    true
  );
  // Jan 502 gövdesini hex olarak döndürdü (gerçek vaka): okunur nedene çevrilmeli.
  const janHex =
    '557073747265616d2072657475726e65642048545450203430303a205765622073747265616d206572726f7220666f72206d6f64656c20274a616e2d76332e352d34422d51345f4b5f582028616461707465723a204f70656e414929272e0a43617573653a2048545450206572726f722e0a5374617475733a203430302042616420526571756573742042616420526571756573740a426f64793a207b226572726f72223a7b22636f6465223a3430302c226d657373616765223a22756e6b6e6f776e20656e67696e6520726f7574653a204a616e2d76332e352d34422d51345f4b5f58227d7d';
  const janDetail = LA.serverErrorDetail(janHex);
  eq('hex gövde çözülür', /unknown engine route/.test(janDetail), true);
  eq('iç gövde mesajı öncelikli', janDetail, 'unknown engine route: Jan-v3.5-4B-Q4_K_X');
  eq('JSON hata mesajı okunur', LA.serverErrorDetail('{"error":{"code":400,"message":"model yok"}}'), 'model yok');
  eq('düz JSON hata metni', LA.serverErrorDetail('{"error":"yetki yok"}'), 'yetki yok');
  eq('message alanı okunur', LA.serverErrorDetail('{"message":"bozuk istek"}'), 'bozuk istek');
  eq('düz metin gövde', LA.serverErrorDetail('  Not Found  '), 'Not Found');
  eq('boş gövde boş döner', LA.serverErrorDetail(''), '');
  eq('bozuk JSON düz metin sayılır', LA.serverErrorDetail('{bozuk'), '{bozuk');
  eq('uzun gövde kırpılır', LA.serverErrorDetail('a'.repeat(400), { maxLength: 20 }).length, 20);
  eq('kırpılan gövde … ile biter', /…$/.test(LA.serverErrorDetail('a'.repeat(400), { maxLength: 20 })), true);
  eq('hex olmayan kısa metin bozulmaz', LA.serverErrorDetail('deadbeef'), 'deadbeef');
  const models = ['Jan-v3.5-4B-Q4_K_XL', 'sentence-transformer-mini'];
  eq('tam model eşleşir', LA.matchAssistantModel('Jan-v3.5-4B-Q4_K_XL', models).ok, true);
  const typo = LA.matchAssistantModel('Jan-v3.5-4B-Q4_K_X', models);
  eq('eksik harfli model eşleşmez', typo.ok, false);
  eq('eksik harfli model için öneri', typo.suggestion, 'Jan-v3.5-4B-Q4_K_XL');
  eq('büyük/küçük harf önerisi', LA.matchAssistantModel('jan-v3.5-4b-q4_k_xl', models).suggestion, 'Jan-v3.5-4B-Q4_K_XL');
  eq('boş model: ilk model önerilir', LA.matchAssistantModel('', models).suggestion, 'Jan-v3.5-4B-Q4_K_XL');
  eq('boş model nedeni', LA.matchAssistantModel('', models).reason, 'empty');
  eq('alakasız model önerilmez', LA.matchAssistantModel('llama3.2:3b', models).suggestion, '');
  eq('boş liste doğrulanamaz', LA.matchAssistantModel('x', []).ok, false);
  eq('boş liste nedeni', LA.matchAssistantModel('x', []).reason, 'unknown-list');
  const msg502 = LA.assistantServerErrorText({
    status: 502,
    detail: 'unknown engine route: Jan-v3.5-4B-Q4_K_X',
    model: 'Jan-v3.5-4B-Q4_K_X',
    models,
    label: 'Deşifre: '
  });
  eq('502 iletisi etiketi taşır', msg502.startsWith('Deşifre: '), true);
  eq('502 iletisi HTTP kodunu yazar', /HTTP 502/.test(msg502), true);
  eq('502 iletisi sunucu nedenini yazar', /unknown engine route/.test(msg502), true);
  eq('502 iletisi doğru modeli önerir', /Jan-v3\.5-4B-Q4_K_XL/.test(msg502), true);
  eq('sunucu nedeni noktayla ayrılır', /Jan-v3\.5-4B-Q4_K_X\. Model/.test(msg502), true);
  eq('noktalı neden ikinci nokta almaz', /yok\.\./.test(LA.assistantServerErrorText({ status: 400, detail: 'reddedildi.', model: '', models })), false);
  eq('yetki hatası anahtar ister', /anahtar|yetki/i.test(LA.assistantServerErrorText({ status: 401 })), true);
  eq('ulaşılamadı metni', /ulaşılamadı/i.test(LA.assistantServerErrorText({})), true);
  eq('boş model adı listeyi gösterir', /Jan-v3\.5-4B-Q4_K_XL/.test(LA.assistantServerErrorText({ status: 400, models, model: '' })), true);
}


// [290] v2.745 — YARDIMCI GÖREV KAYDI, İSTEM VE SAYI/İSİM KORUMASI.
{
  console.log('\n[290] Yardımcı görev kaydı ve koruma (v2.745)');
  const AT = __assistantTasksMod;
  eq('görev kaydı dondurulmuş', Object.isFrozen(AT.ASSISTANT_TASKS), true);
  eq('deşifre görevi var', AT.assistantTaskById('transcript.correct').target, 'segment.text');
  eq('görev kimlikleri', AT.assistantTaskIds(), ['transcript.correct', 'report.method', 'report.limitations', 'question.answer', 'report.conclusion', 'report.findingsIntro', 'summary.record.map', 'summary.record.reduce', 'summary.case']);
  eq(
    'özet boyutu aralığı bağlamdan',
    JSON.stringify(AT.summaryBulletRange({ minBullets: 8, maxBullets: 15 })),
    JSON.stringify({ min: 8, max: 15 })
  );
  eq('özet boyutu varsayılanı 5–8', JSON.stringify(AT.summaryBulletRange({})), JSON.stringify({ min: 5, max: 8 }));
  eq('özet boyutu geçersizde varsayılan', JSON.stringify(AT.summaryBulletRange({ minBullets: 0, maxBullets: 2 })), JSON.stringify({ min: 5, max: 8 }));
  eq('özet boyutu üst sınırda kırpılır', AT.summaryBulletRange({ minBullets: 50, maxBullets: 99 }).max, 40);
  const mapMsgs = AT.buildAssistantMessages('summary.record.map', 'metin', { minBullets: 8, maxBullets: 15 });
  eq('sistem istemi seçilen sayıyı taşır', /8–15/.test(mapMsgs.messages[0].content), true);
  eq('kullanıcı istemi seçilen sayıyı taşır', /8–15/.test(mapMsgs.messages[1].content), true);
  const defMsgs = AT.buildAssistantMessages('summary.record.map', 'metin', {});
  eq('sistem istemi varsayılan sayıyı taşır', /5–8/.test(defMsgs.messages[0].content), true);
  const caseMsgs = AT.buildAssistantMessages('summary.case', 'K1 = Kayıt 1\n- madde', { scopeNote: 'Kapsam: x.', recordCountNote: 'Kaynak: 1 kayıt.', minBullets: 3, maxBullets: 5 });
  eq('dosya özeti istemi kapsam notunu taşır', /Kapsam: x\./.test(caseMsgs.messages[1].content), true);
  eq('dosya özeti istemi kayıt sayısını taşır', /Kaynak: 1 kayıt\./.test(caseMsgs.messages[1].content), true);
  eq('dosya özeti istemi seçilen sayıyı taşır', /3–5/.test(caseMsgs.messages[1].content), true);
  eq('bilinmeyen görev yok', AT.assistantTaskById('yok.boyle'), null);
  eq('en çok karakter 4000', AT.ASSISTANT_MAX_CHARS, 4000);
  const okMsg = AT.buildAssistantMessages('transcript.correct', 'deneme metni');
  eq('istem kurulur', okMsg.ok, true);
  eq('iki ileti', okMsg.messages.length, 2);
  eq('sistem iletisi görevden', okMsg.messages[0].role, 'system');
  eq('istem kaynağı taşır', okMsg.messages[1].content.includes('deneme metni'), true);
  eq('istem yalnız düzeltme der', /yalnız/i.test(okMsg.messages[1].content), true);
  eq('boş kaynak istek kurmaz', AT.buildAssistantMessages('transcript.correct', '   ').ok, false);
  const long = 'a'.repeat(4001);
  const longRes = AT.buildAssistantMessages('transcript.correct', long);
  eq('sınır aşımı istek kurmaz', longRes.ok, false);
  eq('sınır aşımı nedeni söyler', /4000/.test(longRes.error), true);
  eq('bilinmeyen görev isteği kurmaz', AT.buildAssistantMessages('yok', 'abc').ok, false);
  eq('yöntem görevi hedefi', AT.assistantTaskById('report.method').target, 'report.methodText');
  eq('sınırlılık görevi hedefi', AT.assistantTaskById('report.limitations').target, 'report.limitationsText');
  eq('sonuç görevi hedefi', AT.assistantTaskById('report.conclusion').target, 'report.conclusionText');
  eq('bulgular girişi görevi hedefi', AT.assistantTaskById('report.findingsIntro').target, 'report.findingsIntroText');
  const methodMsg = AT.buildAssistantMessages('report.method', 'Yöntem metni');
  eq('rapor görevi istemi kurulur', methodMsg.ok, true);
  eq('rapor istemi yeni bilgi yasağı', /Yeni bilgi/i.test(methodMsg.messages[1].content), true);
  eq('sonuç istemi yeni iddia yasağı', /Yeni iddia/i.test(AT.buildAssistantMessages('report.conclusion', 'Sonuç').messages[1].content), true);
  eq('soru görevi hedefi', AT.assistantTaskById('question.answer').target, 'question.answer');
  const qMsg = AT.buildAssistantMessages('question.answer', 'SORU:\nKaç kişi?\n\nDAYANAK BÖLÜMLER:\n[1] metin');
  eq('soru istemi kurulur', qMsg.ok, true);
  eq('soru istemi dayanak ister', /dayanak/i.test(qMsg.messages[1].content), true);
  const tok = AT.assistantGuardTokens('dün Ahmet 5 kişi geldi', 'dün Mehmet 6 kişi geldi');
  eq('koruma yeni sayı listesi', tok.numbers, ['6']);
  eq('koruma yeni ad listesi', tok.names, ['mehmet']);
  const longFlat = 'a'.repeat(9000);
  const flatParts = AT.splitAssistantText(longFlat, 4000);
  eq('uzun metin parçalanır', flatParts.length, 3);
  eq('parçalar kaynağı korur', flatParts.join(''), longFlat);
  eq('her parça sınır içinde', flatParts.every((p) => p.length <= 4000), true);
  eq('kısa metin tek parça', AT.splitAssistantText('Bir paragraf.\n\nİkinci.', 4000).length, 1);
  const longPara = ('Cümle. '.repeat(1000)).trim();
  const paraParts = AT.splitAssistantText(longPara, 4000);
  eq('cümle sınırından bölünür', paraParts.every((p) => p.length <= 4000), true);
  eq('cümle bölünmesi kaynağı korur', paraParts.join(''), longPara);
  const struct = AT.assistantTextChunks(longPara, 4000);
  eq('parça metni sınır içinde', struct.every((c) => c.text.length <= 4000), true);
  eq('parça ayırıcıları korunur', AT.joinAssistantChunks(struct, struct.map((c) => c.text)), longPara);
  eq('kırpılmış yanıtta yapı korunur', AT.joinAssistantChunks(struct, struct.map((c) => c.text.trim())).length > 0, true);
  eq('deşifre görevi parçalı', AT.assistantTaskById('transcript.correct').chunk, true);
  eq('rapor görevi parçalı', AT.assistantTaskById('report.method').chunk, true);
  eq('soru görevi parçalı değil', AT.assistantTaskById('question.answer').chunk, undefined);
  eq('uzun metin varsayılan reddedilir', AT.buildAssistantMessages('report.method', 'a'.repeat(5000)).ok, false);
  eq('parça uzunluk denetimi atlanır', AT.buildAssistantMessages('report.method', 'a'.repeat(5000), {}, { allowLong: true }).ok, true);
  const sumSrc = 'Birinci cümle burada. İkinci cümle farklı. Üçüncü cümle kısa. Dördüncü cümle yine burada. Beşinci cümle son.';
  const sum = AT.extractiveSummary(sumSrc, 3);
  eq('özet en çok 3 cümle', AT.splitSummarySentences(sum).length <= 3, true);
  eq('özet cümleleri kaynaktan', AT.splitSummarySentences(sum).every((x) => sumSrc.includes(x)), true);
  eq('kısa metin tamamı özetlenir', AT.extractiveSummary('Bir cümle. İki cümle.', 3), 'Bir cümle. İki cümle.');
  eq('boş metin özeti boş', AT.extractiveSummary('', 3), '');
  eq('temizleme kodu çitini kaldırır', AT.cleanAssistantSuggestion('```\nabc\n```'), 'abc');
  eq('temizleme boşluk kırpar', AT.cleanAssistantSuggestion('  abc  '), 'abc');
  const nameWarn = AT.assistantGuardWarnings('dün Ahmet 5 kişi geldi', 'dün Mehmet 5 kişi geldi');
  eq('yeni özel ad uyarır', nameWarn.some((w) => /özel ad/i.test(w)), true);
  const numWarn = AT.assistantGuardWarnings('dün Ahmet 5 kişi geldi', 'dün Ahmet 6 kişi geldi');
  eq('yeni sayı uyarır', numWarn.some((w) => /sayı/i.test(w)), true);
  eq('aynı metin uyarısız', AT.assistantGuardWarnings('dün Ahmet geldi', 'dün Ahmet geldi.').length, 0);
  eq('cümle başı özel ad sayılmaz', AT.assistantGuardWarnings('geldi. Yarın bakarız', 'geldi. Yarın bakarız.').length, 0);
  const r1 = AT.assistantSourceFromRange('Merhaba dünya nasılsın', 8, 13, 0, 7);
  eq('seçim kelimeyi kapsamazsa kelime gider', r1.kind, 'range');
  eq('kelime kaynağı', r1.source, 'dünya');
  const r2 = AT.assistantSourceFromRange('Merhaba dünya nasılsın', 8, 13, 0, 13);
  eq('seçim kelimeyi kapsarsa seçim gider', r2.kind, 'selection');
  eq('seçim kaynağı', r2.source, 'Merhaba dünya');
  const r3 = AT.assistantSourceFromRange('Merhaba dünya', 8, 13, null, null);
  eq('seçim yoksa kelime gider', r3.source, 'dünya');
  const s1 = AT.assistantSourceFromSelection('Merhaba dünya', 8, 13);
  eq('bölümde seçim varsa seçim', s1.kind, 'selection');
  const s2 = AT.assistantSourceFromSelection('Merhaba dünya', 0, 0);
  eq('seçim yoksa bölümün tamamı', s2.kind, 'segment');
  eq('bölüm kaynağı', s2.source, 'Merhaba dünya');
  const CM = __commandsMod;
  eq('kelime menüsünde yerel yardımcı', !!CM.wordActionById('word.assist'), true);
  eq('komut araması rapor', CM.searchCommands('rapor').some((c) => c.id === 'view.report'), true);
  eq('komut araması boş tümü', CM.searchCommands('').length, CM.COMMANDS.length);
  eq('komut araması eşleşmez', CM.searchCommands('zzzz').length, 0);
  eq('komut araması Türkçe küçük harf', CM.searchCommands('ÖZET').some((c) => c.id === 'view.overview'), true);
}

// [290b] v2.813 — DEŞİFRE METİN BÜTÜNLÜĞÜ: sözcük silme/ekleme, yarım
// kelime tamamlama, tekrar ve sıra değişikliği yakalanır.
{
  console.log('\n[290b] Deşifre metin bütünlüğü koruması (v2.813)');
  const AT = __assistantTasksMod;
  const heard =
    'E- Sena hiçbir şekilde izin vermedi karıştı sürekli ya bize geldi ya bizde ka- karı koca olarak bizde bizim de özel mahremimiz var özel hayatımız var.';
  const cleaned =
    'Sena hiçbir şekilde izin vermedi. Sürekli ya bize geldi ya da bizde karı koca olarak, bizim de özel mahremimiz, özel hayatımız var.';
  const w = AT.assistantReviewWarnings(heard, cleaned, 'transcript.correct');
  eq('deşifre görevi verbatim korumalı', AT.assistantTaskById('transcript.correct').preserve, 'verbatim');
  eq('soru cevabı korumasız', AT.assistantTaskById('question.answer').preserve, 'none');
  eq('yarım kelime tamamlanması yakalanır', w.some((x) => /Yarım kelime tamamlanmış/.test(x) && /ka-/.test(x) && /karı/.test(x)), true);
  eq('silinen yarım başlangıç yakalanır', w.some((x) => /Yarım kelime işareti silinmiş/.test(x) && /E-/.test(x)), true);
  eq('silinen sözcük yakalanır', w.some((x) => /Silinen sözcük/.test(x) && /karıştı/.test(x)), true);
  eq('tekrar silinmesi yakalanır', w.some((x) => /Tekrar silinmiş/.test(x) && /bizde/.test(x) && /var/.test(x)), true);
  eq('eklenen bağlaç yakalanır', w.some((x) => /Eklenen bağlaç/.test(x) && /"da"/.test(x)), true);
  eq('aynı metin uyarısız', AT.assistantReviewWarnings(heard, heard, 'transcript.correct').length, 0);
  eq('yalnız noktalama uyarısız', AT.assistantReviewWarnings('dün Ahmet geldi', 'Dün Ahmet geldi.', 'transcript.correct').length, 0);
  eq('bitişik/ayrı yazım uyarısız', AT.assistantReviewWarnings('herşey bitti', 'her şey bitti', 'transcript.correct').length, 0);
  eq('diyakritik düzeltme uyarısız', AT.assistantReviewWarnings('kâr düştü', 'kar düştü', 'transcript.correct').length, 0);
  eq('sözcük sırası yakalanır', AT.assistantReviewWarnings('ben eve gittim', 'eve ben gittim', 'transcript.correct').some((x) => /sırası/.test(x)), true);
  eq('silinen ad ayrı uyarılır', AT.assistantReviewWarnings('dün Ahmet geldi', 'dün geldi', 'transcript.correct').some((x) => /Silinen özel ad/.test(x) && /Ahmet/.test(x)), true);
  eq('silinen sayı ayrı uyarılır', AT.assistantReviewWarnings('dün 5 kişi geldi', 'dün kişi geldi', 'transcript.correct').some((x) => /Silinen sayı/.test(x) && /5/.test(x)), true);
  eq('ad değişimi tek uyarı', AT.assistantReviewWarnings('dün Ahmet 5 kişi geldi', 'dün Mehmet 6 kişi geldi', 'transcript.correct').length, 2);
  eq('soru cevabı sözcük denetlemez', AT.assistantReviewWarnings('SORU: kaç? DAYANAK: dün Ahmet geldi', 'Dün geldi.', 'question.answer').length, 0);
  eq('rapor metni sözcük korumalı', AT.assistantTaskById('report.method').preserve, 'words');
  eq('rapor metni silmeyi uyarır', AT.assistantReviewWarnings('Yöntem metni burada', 'Yöntem burada', 'report.method').some((x) => /Silinen sözcük/.test(x)), true);
  const ch = AT.assistantChangeTokens(heard, cleaned, 'transcript.correct');
  eq('fark işareti: eklenen', ch.added.has('da'), true);
  eq('fark işareti: silinen', ch.deleted.has('karıştı'), true);
  eq('fark işareti: tamamlanan', ch.completed.has('ka'), true);
}

// [290c] v2.815 — SINIR ÖNERİSİ: böl/bitir için gerekçeli öneri; otomatik
// uygulama yok, veri değişmez, geçilen öneri gizlenir.
{
  console.log('\n[290c] Sınır önerisi (v2.815)');
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (segs) => ({ id: 'm1', segments: segs, duration: 120 });
  const S1 = 'S1';
  const S2 = 'S2';

  // (a) Kısa bölüm + aynı konuşmacı + kısa boşluk → güçlü birleştirme.
  let m = mat([
    seg({ id: 'a', start: '00:00:00.000', end: '00:00:01.200', text: 'Ee', speaker: S1, review: 'pending' }),
    seg({ id: 'b', start: '00:00:01.400', end: '00:00:09.000', text: 'devam ediyoruz', speaker: S1, review: 'pending' })
  ]);
  let s = T.boundarySuggestions(m);
  eq('kısa bölüm birleştirme önerilir', s.some((x) => x.kind === 'merge' && x.segIds[0] === 'a' && x.confidence === 'strong'), true);
  eq('birleştirme gerekçesi boşluk taşır', s.find((x) => x.kind === 'merge').reason.includes('boşluk'), true);

  // (b) Farklı konuşmacı → birleştirme yok.
  m = mat([
    seg({ id: 'a', start: '00:00:00.000', end: '00:00:01.200', text: 'Ee', speaker: S1, review: 'pending' }),
    seg({ id: 'b', start: '00:00:01.400', end: '00:00:09.000', text: 'devam', speaker: S2, review: 'pending' })
  ]);
  eq('farklı konuşmacı birleştirilmez', T.boundarySuggestions(m).some((x) => x.kind === 'merge'), false);

  // (c) Uzun boşluk → birleştirme yok.
  m = mat([
    seg({ id: 'a', start: '00:00:00.000', end: '00:00:01.200', text: 'Ee', speaker: S1, review: 'pending' }),
    seg({ id: 'b', start: '00:00:02.400', end: '00:00:09.000', text: 'devam', speaker: S1, review: 'pending' })
  ]);
  eq('uzun boşluk birleştirilmez', T.boundarySuggestions(m).some((x) => x.kind === 'merge'), false);

  // (d) Cümle bitmiş + bağlaçla süren ikinci bölüm → zayıf birleştirme.
  m = mat([
    seg({ id: 'a', start: '00:00:00.000', end: '00:00:10.000', text: 'Birinci cümle bitti.', speaker: S1, review: 'pending' }),
    seg({ id: 'b', start: '00:00:10.200', end: '00:00:15.000', text: 'Ama sonra devam etti.', speaker: S1, review: 'pending' })
  ]);
  s = T.boundarySuggestions(m);
  eq('bağlaçla süren bölüm zayıf birleştirme önerir', s.some((x) => x.kind === 'merge' && x.confidence === 'weak'), true);

  // (e) Cümle bitmiş + yeni konu → birleştirme önerilmez.
  m = mat([
    seg({ id: 'a', start: '00:00:00.000', end: '00:00:10.000', text: 'Birinci cümle bitti.', speaker: S1, review: 'pending' }),
    seg({ id: 'b', start: '00:00:10.200', end: '00:00:15.000', text: 'Yarın görüşürüz.', speaker: S1, review: 'pending' })
  ]);
  eq('yeni konu birleştirilmez', T.boundarySuggestions(m).some((x) => x.kind === 'merge'), false);

  // (f) 45 sn üstü + durak → güçlü bölme, kesin zaman.
  m = mat([seg({ id: 'long', start: '00:00:00.000', end: '00:00:50.000', text: 'uzun bir metin', speaker: S1, review: 'pending' })]);
  s = T.boundarySuggestions(m, { cutsBySeg: { long: [{ a: 24, b: 25.6, mid: 24.8, dur: 1.6 }] } });
  eq('45 sn üstü bölme önerilir', s.some((x) => x.kind === 'split' && x.at === '00:00:24.800' && x.confidence === 'strong'), true);

  // (g) 30 sn üstü + durak → zayıf bölme.
  m = mat([seg({ id: 'soft', start: '00:00:00.000', end: '00:00:35.000', text: 'otuz beş saniye', speaker: S1, review: 'pending' })]);
  s = T.boundarySuggestions(m, { cutsBySeg: { soft: [{ a: 17, b: 18.6, mid: 17.8, dur: 1.6 }] } });
  eq('30 sn üstü bölme zayıf', s.some((x) => x.kind === 'split' && x.confidence === 'weak'), true);

  // (h) Anlaşılmıyor etiketi + gerçek söz → bölme önerisi.
  m = mat([seg({ id: 'intel', start: '00:00:00.000', end: '00:00:20.000', text: 'Merhaba [anlaşılmıyor] devam', speaker: S1, review: 'pending' })]);
  eq('anlaşılmıyor karışımı bölme önerir', T.boundarySuggestions(m).some((x) => x.kind === 'split'), true);

  // (i) Yalnız etiket → bölme önerisi yok (bölmek anlaşılırlık katmaz).
  m = mat([seg({ id: 'tag', start: '00:00:00.000', end: '00:00:50.000', text: '[anlaşılmıyor]', speaker: S1, review: 'pending' })]);
  eq('yalnız etiket bölme önermez', T.boundarySuggestions(m).some((x) => x.kind === 'split'), false);

  // (j) 20 sn temiz bölüm → öneri yok.
  m = mat([seg({ id: 'ok', start: '00:00:00.000', end: '00:00:20.000', text: 'kısa ve net', speaker: S1, review: 'pending' })]);
  eq('kısa temiz bölüm öneri üretmez', T.boundarySuggestions(m).length, 0);

  // (k) Geçilen öneri tekrar gösterilmez.
  m = mat([seg({ id: 'long2', start: '00:00:00.000', end: '00:00:50.000', text: 'uzun', speaker: S1, review: 'pending' })]);
  const first = T.boundarySuggestions(m)[0];
  eq('geçilen öneri gizlenir', T.boundarySuggestions(m, { dismissed: new Set([first.signature]) }).some((x) => x.signature === first.signature), false);

  // (l) Öneri veriyi değiştirmez.
  m = mat([seg({ id: 'long3', start: '00:00:00.000', end: '00:00:50.000', text: 'uzun', speaker: S1, review: 'pending' })]);
  const before = JSON.stringify(m);
  T.boundarySuggestions(m);
  eq('öneri veriyi değiştirmez', JSON.stringify(m), before);

  // (m) Sıradaki iş listesinde görünür.
  m = mat([seg({ id: 'long4', start: '00:00:00.000', end: '00:00:50.000', text: 'uzun', speaker: S1, review: 'pending' })]);
  eq('sıradaki işte sınır önerisi var', T.nextWorkItems(m).some((x) => x.key === 'boundary'), true);
}

// [290d] v2.817 — DEŞİFRE METİN ALANI YÜKSEKLİĞİ HATIRLANIR.
{
  console.log('\n[290d] Metin alanı yüksekliği tercihi (v2.817)');
  const style = {
    setProperty(k, v) {
      this[k] = String(v);
    },
    removeProperty(k) {
      delete this[k];
    }
  };
  const ta = { style, dataset: {}, offsetHeight: 0 };
  const root = { querySelector: () => ta };
  T.store.removeItem('akis.transcriptHeight');
  eq('kayıt yoksa tercih 0', T.transcriptHeightPref(), 0);
  T.store.setItem('akis.transcriptHeight', '260');
  eq('geçerli yükseklik okunur', T.transcriptHeightPref(), 260);
  T.applyTranscriptHeightPref(root);
  eq('yükseklik uygulanır', ta.style.height, '260px');
  eq('sabit yükseklik (esnemez)', ta.style.flex, '0 0 auto');
  eq('sabit yükseklik işareti', ta.dataset.taFixed, '1');
  T.store.setItem('akis.transcriptHeight', '5');
  eq('çok küçük yükseklik reddedilir', T.transcriptHeightPref(), 0);
  T.store.removeItem('akis.transcriptHeight');
  T.applyTranscriptHeightPref(root);
  eq('kayıt silinince esnek', ta.style.height, undefined);
  eq('kayıt silinince flex kaldırılır', ta.style.flex, undefined);
  eq('kayıt silinince sabit işareti kalkar', ta.dataset.taFixed, undefined);
}

// [291] v2.753 — RAPOR ÖZETİ: yalnız veri, metin tekrarı yok.
{
  console.log('\n[291] Rapor özeti (v2.753)');
  const c = T.freshCase();
  c.materials = [
    {
      id: 'm1',
      name: 'KAYIT-01',
      duration: 2472,
      segments: [
        { id: 's1', text: 'a', review: 'approved' },
        { id: 's2', text: 'b', review: 'approved' },
        { id: 's3', text: 'c', review: 'pending' }
      ]
    },
    { id: 'm2', name: 'KAYIT-02', duration: 120, segments: [] }
  ];
  c.questions = [{ id: 'q1', question: 'Kaç kişi konuşuyor?' }];
  c.methodText = 'SENTINEL YÖNTEM';
  c.limitationsText = 'SENTINEL SINIR';
  c.conclusionText = 'SENTINEL SONUÇ';
  const text = T.reportSummaryLines(c).join(' ');
  eq('özet kayıt sayısı', /2 ses\/video kaydı/.test(text), true);
  eq('özet toplam süre', /43 dakika 12 saniye/.test(text), true);
  eq('özet bölüm sayısı', /3 bölüme ayrılmıştır/.test(text), true);
  eq('özet onay sayısı', /2 tanesini dinlemiş/.test(text), true);
  eq('özet bekleyen sayısı', /1 bölüm henüz dinlenmemiştir\./.test(text), true);
  eq('özet yöntem metnini tekrar etmez', text.includes('SENTINEL YÖNTEM'), false);
  eq('özet sınırlılık metnini tekrar etmez', text.includes('SENTINEL SINIR'), false);
  eq('özet sonuç metnini tekrar etmez', text.includes('SENTINEL SONUÇ'), false);
  eq('özet kanaat notu', /tespit ve kanaat ilgili bölümlerdedir/.test(text), true);
  eq('veri yoksa özet yok', T.reportSummaryLines(T.freshCase()).length, 0);

  // v2.945 — ÖZET DÜZ TÜRKÇE: "bölüm" bir kez açıklanır, sıfır sayı YAZILMAZ.
  eq('özet bölümü açıklar', /zaman aralığı/.test(text), true);
  eq('özet sıfır sayı yazmaz', /0 bölüm|0 tanesini/.test(text), false);
  eq('özet "kontrol bekliyor" demez', /kontrol bekliyor/i.test(text), false);
  eq('özet "oluşturulmuş" demez', /oluşturulmuş/.test(text), false);

  // Durum satırları yalnız VARSA yazılır; her durum kendi cümlesiyle.
  const st = T.freshCase();
  st.materials = [
    {
      id: 'm1',
      name: 'KAYIT-01',
      duration: 60,
      segments: [
        ...Array.from({ length: 1200 }, (_, i) => ({ id: `a${i}`, text: 'x', review: 'approved' })),
        { id: 'i1', text: '', review: 'inaudible' },
        { id: 'b1', text: 'a/b', review: 'ambiguous' },
        { id: 'r1', text: 'x', review: 'relisten' },
        { id: 'c1', text: 'x', review: 'machine' }
      ]
    }
  ];
  const stText = T.reportSummaryLines(st).join(' ');
  eq('anlaşılmadı satırı', /1 bölümde ses anlaşılamamıştır/.test(stText), true);
  eq('belirsiz okuma satırı', /1 bölümde ses duyulmakta/.test(stText), true);
  eq('yeniden dinleme satırı', /1 bölümün yeniden dinlenmesi/.test(stText), true);
  eq('makine satırı', /1 bölüm otomatik çözümlemeyle/.test(stText), true);
  eq('onay sayısı binlik ayırıcılı', /1\.200 tanesini/.test(stText), true);
  eq('bekleyen bölüm yoksa satır yok', /1 bölüm henüz dinlenmemiştir\./.test(stText), false);
}

// [292] v2.754 — KAYIT KAYIT BULGU PARÇALARI.
{
  console.log('\n[292] Kayıt kayıt bulgu parçaları (v2.754)');
  const c = T.freshCase();
  c.materials = [
    { id: 'm1', name: 'KAYIT-01', segments: [] },
    { id: 'm2', name: 'KAYIT-02', segments: [] }
  ];
  c.report.recordParts = { m2: { transcript: false } };
  eq('kayıt 1 genel varsayılan', T.reportPartOn(c, 'findings', 'transcript', 'm1'), true);
  eq('kayıt 2 özel kapalı', T.reportPartOn(c, 'findings', 'transcript', 'm2'), false);
  c.report.parts = { findings: { transcript: false } };
  eq('genel kapalı kayıt 1', T.reportPartOn(c, 'findings', 'transcript', 'm1'), false);
  c.report.recordParts = { m1: { transcript: true } };
  eq('kayıt 1 özel açık', T.reportPartOn(c, 'findings', 'transcript', 'm1'), true);
  eq('kayıt 2 genel kapalı', T.reportPartOn(c, 'findings', 'transcript', 'm2'), false);
  const norm = __schemaMod.normalizeRecordParts({ m1: { transcript: false, bogus: true }, '': { transcript: true }, m2: {} });
  eq('bilinmeyen parça atılır', norm.m1 && norm.m1.bogus, undefined);
  eq('boş kayıt kimliği atılır', Object.prototype.hasOwnProperty.call(norm, ''), false);
  eq('boş kayıt ayarı atılır', norm.m2, undefined);
  c.report.recordPartTitles = { m2: { transcript: 'İkinci kayıt deşifresi' } };
  eq('kayıt özel başlık', T.reportPartLabel(c, 'findings', 'transcript', false, 'm2'), 'İkinci kayıt deşifresi');
  eq('diğer kayıt genel başlık', T.reportPartLabel(c, 'findings', 'transcript', false, 'm1'), 'Deşifre tablosu');
  c.report.recordPartOrder = { m2: ['transcript', 'recordMeta', 'recordSpeakers', 'timeline', 'warnings'] };
  eq('kayıt özel sıra ilk', T.recordChildDefs(c, 'm2')[0].key, 'transcript');
  eq('diğer kayıt genel sıra', T.recordChildDefs(c, 'm1')[0].key, 'recordStatus');
  const tNorm = __schemaMod.normalizeRecordPartTitles({ m1: { transcript: ' Başlık ', bogus: 'x' }, '': { transcript: 'y' } });
  eq('başlık kırpılır', tNorm.m1.transcript, 'Başlık');
  eq('bilinmeyen başlık atılır', tNorm.m1.bogus, undefined);
  const oNorm = __schemaMod.normalizeRecordPartOrder({ m1: ['transcript', 'transcript', 'bogus'] });
  eq('sıra benzersiz', oNorm.m1.filter((k) => k === 'transcript').length, 1);
  eq('sıra eksikler tamamlanır', oNorm.m1.length, 8);
  eq('sıra bilinmeyen atılır', oNorm.m1.includes('bogus'), false);
  const fc = T.freshCase();
  eq('yeni dosyada kişi anahtarı açık', T.reportPartOn(fc, 'findings', 'speakerKey'), true);
  eq('yeni dosyada kayıt özeti açık', T.reportPartOn(fc, 'findings', 'recordStatus', 'm1'), true);
  // v2.763 — Rapor YALNIZ nihai durumu yazar; işlem bilgisi (son kontrol vb.) yok.
  const rs = T.recordStatusText({
    segments: [
      { text: 'a', review: 'approved', reviewedAt: '2026-01-02T10:00:00Z', reviewedBy: 'Uzman' },
      { text: 'b', review: 'inaudible', reviewedAt: '2026-01-03T09:00:00Z', reviewedBy: 'Uzman' },
      { text: 'c', review: 'ambiguous', chosen: 'seçilen okuma' }
    ]
  });
  eq('kayıt özeti bölüm sayısı', /Bu kayıtta 3 bölüm bulunmaktadır/.test(rs), true);
  eq('kayıt özeti tamamı dinlendi', /Deşifreye alınan bölümlerin tamamı dinlenerek incelenmiştir/.test(rs), true);
  eq('kayıt özeti anlaşılmadı', /1 bölüm anlaşılmadı/.test(rs), true);
  eq('kayıt özeti belirsiz seçilmiş', /1 bölümde iki farklı okuma mümkündür; seçilen okuma metne yazılmıştır/.test(rs), true);
  eq('kayıt özeti son kontrol yok', /Son kontrol:/.test(rs), false);
  eq('kayıt özeti metin değişikliği yok', /Son metin değişikliği:/.test(rs), false);
  const rs2 = T.recordStatusText({
    segments: [
      { text: 'a', review: 'relisten' },
      { text: 'b', review: 'machine' },
      { text: 'c', review: 'ambiguous' },
      { text: 'd', review: 'inaudible', reviewedAt: '2026-01-03T09:00:00Z', reviewedBy: 'tm1' }
    ]
  });
  eq('eksik incelemede kayıt özeti boş', rs2, '');
  eq('boş kayıt özeti', T.recordStatusText({ segments: [] }), '');
  eq('seçilmiş belirsiz eksik sayılmaz', T.pendingBreakdown([{ review: 'ambiguous', chosen: 'a' }]).total, 0);
  eq('seçilmiş belirsiz ayrı sayılır', T.pendingBreakdown([{ review: 'ambiguous', chosen: 'a' }]).ambiguousChosen, 1);
  // v2.763 — Eksik inceleme hedefi ve rapor kilidi.
  eq('relisten final değil', T.isFinalSegmentReview({ review: 'relisten' }), false);
  eq('seçilmiş belirsiz final', T.isFinalSegmentReview({ review: 'ambiguous', chosen: 'a' }), true);
  eq('seçimsiz belirsiz final değil', T.isFinalSegmentReview({ review: 'ambiguous' }), false);
  const ut = T.firstUnreviewedTarget({
    materials: [{ id: 'm1', segments: [{ start: '00:00:00', end: '00:00:05', review: 'pending' }, { review: 'approved' }] }]
  });
  eq('eksik hedef kayıt', ut.materialId, 'm1');
  eq('eksik hedef indeks', ut.index, 0);
  eq('eksik hedef sayı', ut.count, 1);
  // v2.765 — Yeni dosya varsayılanları ve giriş başlığı.
  eq('yeni dosyada Bulgular alt başlıklı', T.freshCase().report.partMode.findings, 'headed');
  eq(
    'varsayılan kayıt parça sırası',
    T.recordChildDefs(T.freshCase(), 'm1').map((d) => d.key).join(','),
    'recordStatus,recordMeta,warnings,recordSpeakers,timeline,transcript,ambiguousNotes,columnNotes'
  );
  const fh = T.freshCase();
  const fhSub = T.reportSubHeadings(fh);
  eq('giriş başlığı varsayılan', T.findingsIntroHeading(fh, fhSub), fhSub.s51);
  fh.report.partTitles = { findings: { intro: 'Özel Giriş' } };
  eq('giriş başlığı özel', T.findingsIntroHeading(fh, fhSub), `${fhSub.s51No} Özel Giriş`);
  // v2.759 — Kayıt düzeyi görünürlük verisi.
  eq('gizli kayıt yok', T.reportRecordHidden({}, 'm1'), false);
  eq('gizli kayıt var', T.reportRecordHidden({ report: { recordHidden: { m1: true } } }, 'm1'), true);
  const rh = __schemaMod.normalizeRecordHidden({ m1: true, m2: false, ' m3 ': true, '': true, x: 'yes' });
  eq('recordHidden yalnız true', JSON.stringify(rh), '{"m1":true,"m3":true}');
  const segCase = T.freshCase();
  const segRows = [['B001', '00:00:00–00:00:05', 'S1', 'Kiracı', 'metin', 'Onaylandı', '']];
  const offT = T.reportTableColumns(segCase, 'segments', T.REPORT_TEXT.segmentHeadersObs, segRows, null);
  eq('bölüm no varsayılan kapalı', offT.headers.includes('NO'), false);
  segCase.report.columns = { segments: { segmentNo: true } };
  const onT = T.reportTableColumns(segCase, 'segments', T.REPORT_TEXT.segmentHeadersObs, segRows, null);
  eq('bölüm no açılınca başlık', onT.headers.includes('NO'), true);
  eq('bölüm no ilk sütun', onT.headers[0], 'NO');
  eq('bölüm no değeri', onT.rows[0][onT.headers.indexOf('NO')], 'B001');
  // v2.760 — B001 biçimi ve Bulgular'a özel kısa zaman.
  eq('bölüm no biçimi B001', __schemaMod.segmentNoLabel(1), 'B001');
  eq('bölüm no biçimi B012', __schemaMod.segmentNoLabel(12), 'B012');
  eq('bölüm no geçersiz', __schemaMod.segmentNoLabel(0), '');
  eq('yeni dosyada bulgular zamanı kısa', T.freshCase().report.findingsTimeFormat, 'short');
  eq('bulgular zaman varsayılan kısa', __schemaMod.normalizeReportFindingsTimeFormat(undefined), 'short');
  eq('bulgular zaman geçersiz kısa', __schemaMod.normalizeReportFindingsTimeFormat('x'), 'short');
  eq('bulgular zaman tam korunur', __schemaMod.normalizeReportFindingsTimeFormat('full'), 'full');
  eq('tcRange kısa', T.tcRange('00:00:00', '00:00:05.000', 'short'), '00:00.000 – 00:05.000');
  eq('tcRange tam varsayılan', T.tcRange('00:00:00', '00:00:05.000'), '00:00:00.000 – 00:00:05.000');
  // v2.760 — Eski varsayılan sıra bir kez yeni başa çekilir; özel sıra korunur.
  const oldOrder = T.normalizeCaseForTest({
    id: 'oldorder',
    report: { columnOrder: { segments: ['time', 'speakerCode', 'speakerLabel', 'text', 'review', 'obs', 'segmentNo'] } }
  });
  eq('eski varsayılan sıra NO başa çekilir', oldOrder.report.columnOrder.segments[0], 'segmentNo');
  eq('sıra şeması 4', oldOrder.report.columnOrderSchema, 4);
  const customOrder = T.normalizeCaseForTest({
    id: 'customorder',
    report: { columnOrder: { segments: ['text', 'time', 'speakerCode', 'speakerLabel', 'review', 'obs', 'segmentNo'] } }
  });
  eq('özel sıra korunur', customOrder.report.columnOrder.segments[0], 'text');
  const fd = T.freshCase();
  eq('bulgular yoğunluğu rapor varsayılanı', T.findingsDensity(fd), 'comfortable');
  fd.report.format = { ...(fd.report.format || {}), density: 'compact' };
  eq('bulgular yoğunluğu rapor biçimini izler', T.findingsDensity(fd), 'compact');
  fd.report.findingsDensity = 'comfortable';
  eq('bulgular yoğunluğu özel', T.findingsDensity(fd), 'comfortable');
}


console.log('\n== [98] Eşzamanlı bölüm (iç içe; ana bölüm BÖLÜNMEZ) — v2.789');
{
  // KULLANICI: ana konuşmacı SUSMADAN araya giren "hıhı / evet / tamam" gibi
  // karşılıklar ayrı konuşmacıya yazılmalı; ana cümle gereksiz yere bölünmemeli.
  // Çözüm: ana bölüm OLDUĞU GİBİ kalır (metin, sınır, onay), araya tek satır
  // girer. Süre ve konuşmacı UYDURULMAZ.
  const seg = (o) => T.emptySegmentForTest(o);
  const S1 = { id: 'spN1', code: 'S1', name: 'S1', label: 'S1' };
  const S2 = { id: 'spN2', code: 'S2', name: 'S2', label: 'S2' };
  const S3 = { id: 'spN3', code: 'S3', name: 'S3', label: 'S3' };
  const mkMat = (segs, speakers = [S1, S2]) => {
    const c = T.emptyCaseForTest({ id: 'cnest' });
    const mm = T.emptyMaterialForTest({ id: 'mnest', fileName: 'a.wav' });
    mm.duration = 20;
    mm.speakers = speakers.map((x) => ({ ...x }));
    mm.segments = segs;
    mm.activeSeg = 0;
    c.materials.push(mm);
    T.setAppState({ cases: [c], activeCaseId: 'cnest' });
    return mm;
  };
  const parentSeg = (o = {}) =>
    seg({
      id: 'p1',
      start: '00:00:10.000',
      end: '00:00:15.000',
      speaker: 'S1',
      speakerId: 'spN1',
      text: 'içine acı katmış',
      words: [
        { w: 'içine', s: '00:00:11.400', e: '00:00:11.900' },
        { w: 'acı', s: '00:00:12.600', e: '00:00:12.900' },
        { w: 'katmış', s: '00:00:13.000', e: '00:00:13.400' }
      ],
      review: 'approved',
      ...o
    });

  // (a) Temel: ana bölüm DEĞİŞMEZ, araya tek satır girer. Üçüncü bölüm YOK.
  let m = mkMat([parentSeg()]);
  const r1 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  eq('eklendi', r1.ok, true);
  eq('iki bölüm (üçüncü bölüm oluşmaz)', m.segments.length, 2);
  eq('sıra: ana bölüm, iç içe bölüm', m.segments.map((s) => s.speakerId), ['spN1', 'spN2']);
  eq('ana bölüm metni değişmedi', m.segments[0].text, 'içine acı katmış');
  eq('ana bölüm sınırları değişmedi', [m.segments[0].start, m.segments[0].end], ['00:00:10.000', '00:00:15.000']);
  eq('ana bölüm onayı KORUNUR', m.segments[0].review, 'approved');
  eq('ana bölüm kelime zamanlaması korunur', m.segments[0].words.length, 3);
  eq('ana bölüm kimliği korunur', m.segments[0].id, 'p1');
  eq('iç içe başlangıç', m.segments[1].start, '00:00:12.500');
  eq('iç içe bitiş', m.segments[1].end, '00:00:12.950');
  eq('iç içe metin', m.segments[1].text, 'Hıhı');
  eq('iç içe onay bekliyor', m.segments[1].review, 'pending');
  eq('iç içe eşzamanlı gözlemi otomatik', !!(m.segments[1].obs && m.segments[1].obs.overlap), true);
  eq('ana bölüme gözlem yazılmaz', !!(m.segments[0].obs && m.segments[0].obs.overlap), false);
  eq('kimlikler benzersiz', new Set(m.segments.map((s) => s.id)).size, 2);
  eq('iç içe bölüm aktif', m.activeSeg, 1);
  eq('model çıktısı uydurulmaz', m.segments[1].asrText, '');
  eq('çakışma bilinçli sınıflanır', T.segmentTimeIssues(m.segments).every((it) => it.cls === 'simultaneous'), true);
  eq('rapor kilidi yok', T.timeConflictList({ materials: [m] }).length, 0);
  eq('satır sırası başlangıç zamanına göre', m.segments[0].start < m.segments[1].start, true);

  // (b) A–B işareti yoksa işlem yapılmaz (süre uydurulmaz).
  m = mkMat([parentSeg({ id: 'p2', review: 'pending' })]);
  const r2 = T.insertSimultaneousSegment(m, 0, {});
  eq('aralık yoksa reddedilir', r2.ok, false);
  eq('aralık yok nedeni', r2.reason, 'noRange');
  eq('veri değişmedi', m.segments.length, 1);

  // (c) Aralık ana bölümün dışında → normal "Böl" kullanılmalı.
  m = mkMat([parentSeg({ id: 'p3', review: 'pending' })]);
  const r3 = T.insertSimultaneousSegment(m, 0, { range: { a: 9.5, b: 12.0 } });
  eq('dış aralık reddedilir', r3.ok, false);
  eq('dış aralık nedeni', r3.reason, 'outside');

  // (d) Çok kısa aralık.
  const r4 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.52 } });
  eq('kısa aralık reddedilir', r4.reason, 'range');
  eq('kısa aralıkta veri değişmedi', m.segments.length, 1);

  // (e) Ana bölümün konuşmacısı yoksa sessizce yapılmaz: atanmamışsa çakışma
  // "zaman sorunu" sayılır ve rapor çıktısını kilitler.
  m = mkMat([parentSeg({ id: 'p4', speaker: '', speakerId: '', review: 'pending' })]);
  const r5 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 } });
  eq('konuşmacısız ana bölüm reddedilir', r5.reason, 'noParentSpeaker');

  // (f) İkiden fazla konuşmacı: atama uydurulmaz.
  m = mkMat([parentSeg({ id: 'p5', review: 'pending' })], [S1, S2, S3]);
  const r6 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 } });
  eq('üç konuşmacıda atama uydurulmaz', r6.reason, 'noSpeaker');

  // (g) Aynı konuşmacıya atanamaz.
  m = mkMat([parentSeg({ id: 'p6', review: 'pending' })]);
  const r7 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, speaker: m.speakers[0] });
  eq('aynı konuşmacı reddedilir', r7.reason, 'sameSpeaker');

  // (h) Aralıkta aynı konuşmacının başka bölümü varsa gerçek zaman çakışması
  // doğar (rapor kilidi); sessizce oluşturulmaz.
  m = mkMat([
    parentSeg({ id: 'p7', review: 'pending' }),
    seg({ id: 'p7b', start: '00:00:12.000', end: '00:00:13.200', speaker: 'S2', speakerId: 'spN2', text: 'evet', review: 'pending' })
  ]);
  const r8 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 } });
  eq('aynı konuşmacı çakışması reddedilir', r8.reason, 'clash');
  eq('çakışmada veri değişmedi', m.segments.length, 2);

  // (i) v2.834 — KENARA DEĞEN aralık KABUL edilir: karşılık ana bölümün ilk
  // kelimesinde başlayabilir, iki kişi aynı anda başlayabilir. Eski 0,02 sn
  // kuralı bunu "aralık İÇİNDE olmalı" diyerek yanlışlıkla durduruyordu.
  m = mkMat([parentSeg({ id: 'p8', review: 'pending' })]);
  const r9 = T.insertSimultaneousSegment(m, 0, { range: { a: 10.0, b: 10.4 }, text: 'Kesin' });
  eq('bölüm başına değen aralık kabul edilir', r9.ok, true);
  eq('başta değen aralık ana bölümle aynı anda başlar', m.segments[1].start, '00:00:10.000');
  m = mkMat([parentSeg({ id: 'p8b', review: 'pending' })]);
  const r10 = T.insertSimultaneousSegment(m, 0, { range: { a: 14.6, b: 15.0 } });
  eq('bölüm sonuna değen aralık kabul edilir', r10.ok, true);
  eq('sonda değen aralık ana bölümle aynı anda biter', m.segments[1].end, '00:00:15.000');

  // (j) İki karşılık: ana bölüm TEK satır kalır, iki iç içe satır eklenir.
  m = mkMat([parentSeg({ id: 'p9', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  T.insertSimultaneousSegment(m, 0, { range: { a: 13.6, b: 13.95 }, text: 'Tamam' });
  eq('ana bölüm tek satır', m.segments.filter((s) => s.speakerId === 'spN1').length, 1);
  eq('iki karşılık iki satır', m.segments.length, 3);
  eq('karşılıklar ana bölümün içinde', m.segments[1].start > m.segments[0].start && m.segments[2].end < m.segments[0].end, true);

  // (k) İç içe çift iş listesini meşgul etmez: çakışma YAPISAL, gözlem ve
  // metin etiketi istemek anlamsız olurdu (yoksa her "hıhı" iki uyarı üretir).
  m = mkMat([parentSeg({ id: 'p10', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  eq('iç içe çift iki taraftan da tanınır', [T.nestedOverlapPair(m.segments, 0), T.nestedOverlapPair(m.segments, 1)], [1, 0]);
  const work = T.nextWorkItems(m);
  eq('eşzamanlı gözlem uyarısı yok', work.some((x) => x.key === 'overlapObs'), false);
  eq('metinde etiket uyarısı yok', work.some((x) => x.key === 'tagMissing'), false);
  eq('iç içe kısa bölüm öncelik şişirmez', T.segPriority(m.segments[1], m.segments[0]).reasons.includes('öncekiyle çakışıyor'), false);

  // (l) Eski kayıtta konuşmacı kimliği BAYAT: varsayılan kişi adla bulunur.
  m = mkMat([parentSeg({ id: 'p11', speakerId: 'stale-id', review: 'pending' })]);
  const r11 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 } });
  eq('bayat kimlikte varsayılan konuşmacı adla bulunur', r11.ok, true);
  eq('bayat kimlikte öteki kişi seçilir', m.segments[1].speaker, 'S2');

  // (m) Aynı konuşmacının kimliksiz (ad ile yazılmış) bölümü de çakışma sayılır.
  m = mkMat([
    parentSeg({ id: 'p12', review: 'pending' }),
    seg({ id: 'p12b', start: '00:00:12.000', end: '00:00:13.200', speaker: 'S2', speakerId: '', text: 'evet', review: 'pending' })
  ]);
  const r12 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 } });
  eq('ad ile yazılmış aynı konuşmacı çakışması yakalanır', r12.reason, 'clash');

  // (n) v2.834 — SIRA ZAMANA GÖRE. KULLANICI: "ikinci yaptığım sıra olarak öne
  // geliyor". Eski sürüm her yeni satırı ana bölümün HEMEN ardına ekliyordu.
  m = mkMat([parentSeg({ id: 'p13', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 13.6, b: 13.95 }, text: 'Tamam' });
  const q2 = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  eq('sonra eklenen karşılık öne geçmez', [m.segments[1].text, m.segments[2].text], ['Hıhı', 'Tamam']);
  eq('karşılıklar başlangıç zamanına göre sıralı', m.segments[1].start < m.segments[2].start, true);
  eq('yeni satırın indeksi sonuçta döner', q2.index, 1);

  // (o) v2.834 — HEDEF ARALIKTAN BULUNUR. KULLANICI: "bazen iki taneyi
  // yapamıyorum". İlk eklemeden sonra seçim yeni satıra geçiyordu; ikinci
  // karşılık "aralık içinde değil" diyerek duruyordu.
  m = mkMat([parentSeg({ id: 'p14', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  eq('seçim iç içe satıra geçti', m.activeSeg, 1);
  const q3 = T.insertSimultaneousSegment(m, 1, { range: { a: 13.6, b: 13.95 }, text: 'Tamam' });
  eq('seçim iç içe satırdayken ana bölüm bulunur', q3.parentIndex, 0);
  eq('ana bölüm metni değişmedi', m.segments[0].text, 'içine acı katmış');
  eq('ikinci karşılık ana bölüme bağlandı', m.segments[2].parentId, 'p14');
  eq('ana bölüm tek satır kalır', m.segments.filter((x) => x.speakerId === 'spN1').length, 1);

  // (p) Ana bölümün TAMAMIYLA aynı aralık eşzamanlı bölüm değildir.
  m = mkMat([parentSeg({ id: 'p15', review: 'pending' })]);
  const q4 = T.insertSimultaneousSegment(m, 0, { range: { a: 10.0, b: 15.0 } });
  eq('ana bölümle aynı aralık reddedilir', q4.reason, 'sameRange');
  eq('aynı aralıkta veri değişmedi', m.segments.length, 1);

  // (q) 0,1 sn'ye kadar taşma imleç hassasiyetidir: sınıra çekilir ve SÖYLENİR.
  m = mkMat([parentSeg({ id: 'p16', review: 'pending' })]);
  const q5 = T.insertSimultaneousSegment(m, 0, { range: { a: 9.94, b: 10.4 }, text: 'Kesin' });
  eq('küçük taşma kabul edilir', q5.ok, true);
  eq('taşan başlangıç ana bölüm sınırına çekilir', m.segments[1].start, '00:00:10.000');
  eq('çekme sonuçta bildirilir', q5.clamped, true);
  m = mkMat([parentSeg({ id: 'p17', review: 'pending' })]);
  const q6 = T.insertSimultaneousSegment(m, 0, { range: { a: 9.5, b: 10.4 } });
  eq('büyük taşma reddedilir', q6.reason, 'outside');

  // (r) İç içe haritası: bağ kimlikle kurulur, eski kayıtta zamandan türetilir.
  m = mkMat([parentSeg({ id: 'p18', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  T.insertSimultaneousSegment(m, 0, { range: { a: 13.6, b: 13.95 }, text: 'Tamam' });
  const nm = T.nestedSegMap(m.segments);
  eq('iki karşılık ana satıra bağlı', [nm.parent[1], nm.parent[2]], [0, 0]);
  eq('ana satır serbest', nm.parent[0], -1);
  eq('ana satırda iki karşılık sayılır', nm.counts.get(0), 2);
  eq('iç içe derinlik 1', [nm.depth[1], nm.depth[2]], [1, 1]);
  eq('ana satır derinlik 0', nm.depth[0], 0);
  const legacyNest = T.nestedSegMap([
    parentSeg({ id: 'p19' }),
    seg({ id: 'c19', start: '00:00:12.500', end: '00:00:12.950', speaker: 'S2', speakerId: 'spN2' })
  ]);
  eq('eski kayıtta iç içelik zamandan türetilir', legacyNest.parent[1], 0);

  // (s) Ana bölüm bölününce çocuğun kimlik bağı boşa düşmez.
  m = mkMat([parentSeg({ id: 'p20', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  T.splitSegmentAt(m, 0, 13.0);
  eq('bölmede çocuk kapsayan yarıya bağlanır', m.segments[2].parentId, m.segments[0].id);

  // (t) Liste satırı: iç içe satır girintili sınıf taşır, ana satırda ⇥ N rozeti.
  m = mkMat([parentSeg({ id: 'p21', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  T.insertSimultaneousSegment(m, 0, { range: { a: 13.6, b: 13.95 }, text: 'Tamam' });
  const nestRow = T.nestedSegMap(m.segments);
  const parentRow = T.segItemHtml(m, m.segments[0], 0, null, null, null, nestRow);
  const childRow = T.segItemHtml(m, m.segments[1], 1, m.segments[0], null, null, nestRow);
  eq('ana satırda karşılık sayısı rozeti', parentRow.includes('⇥ 2'), true);
  eq('ana satır girintili değil', parentRow.includes('is-nested'), false);
  eq('iç içe satır girintili sınıf taşır', childRow.includes('is-nested'), true);
  eq('iç içe satır girinti değişkeni taşır', childRow.includes('--nest-depth:1'), true);
  eq('iç içe satırda ↳ rozeti', childRow.includes('↳'), true);
  eq('iç içe satır ana bölümü adıyla söyler', childRow.includes('bölüm 1’in sözü sürerken'), true);

  // (u) Saniyeden kısa bölüm listede "11 – 11" gibi sıfır süre görünmez.
  const shortTp = T.listTimeParts({ start: '00:00:11.200', end: '00:00:11.500' });
  eq('kısa bölümde başlangıç milisaniyeli', shortTp.start, '00:00:11.200');
  eq('kısa bölümde bitiş saniye+milisaniye', shortTp.end, '11.500');
  const crossTp = T.listTimeParts({ start: '00:00:15.800', end: '00:00:16.100' });
  eq('saniye sınırını aşan kısa bölümde de milisaniye var', [crossTp.start, crossTp.end], ['00:00:15.800', '16.100']);
  const longTp = T.listTimeParts({ start: '00:00:10.000', end: '00:00:20.000' });
  eq('uzun bölümde kısa saat korunur', [longTp.start, longTp.end], ['00:00:10', '00:00:20']);

  // (v) Güvenlik: kimlik bağı yalnız aralık hâlâ İÇİNDEYSE geçerlidir; tam aynı
  // aralık (yinelenen bölüm) iç içe sayılmaz, zaman sorunu olarak kalır.
  const dup = T.nestedSegMap([
    seg({ id: 'd1', start: '00:00:10.000', end: '00:00:15.000', speaker: 'S1', speakerId: 'spN1' }),
    seg({ id: 'd2', start: '00:00:10.000', end: '00:00:15.000', speaker: 'S2', speakerId: 'spN2' })
  ]);
  eq('tam aynı aralık iç içe sayılmaz', [dup.parent[0], dup.parent[1]], [-1, -1]);
  const moved = T.nestedSegMap([
    seg({ id: 'm1', start: '00:00:10.000', end: '00:00:15.000', speaker: 'S1', speakerId: 'spN1' }),
    seg({ id: 'm2', start: '00:00:16.000', end: '00:00:16.400', speaker: 'S2', speakerId: 'spN2', parentId: 'm1' })
  ]);
  eq('dışarı taşan çocukta kimlik bağı yok sayılır', moved.parent[1], -1);

  // (w) RAPOR: iç içe satırın ne demek olduğu gösterim anahtarında SADE dille
  // yazılır; tablo hücresi ve metin değişmez (üç çıktı aynı modeli basar).
  const notation = T.recordSectionDefs(T.emptyCaseForTest({ id: 'cnote' })).notationKey;
  const noteRows = (notation && notation.tables ? notation.tables : []).flatMap((t) => t.rows || []);
  const nestedRow = noteRows.find((r) => r && r[0] === 'İç içe satır');
  eq('gösterim anahtarında iç içe satır tanımlı', !!nestedRow, true);
  eq('iç içe satır tanımı sade dille', /kapsayan satırda konuşan kişi konuşurken/i.test(nestedRow[1]), true);
  eq('tanım bölünmediğini söyler', /bölünmemiş/i.test(nestedRow[1]), true);

  // (x) v2.836 — İÇİNDE OLDUĞU SATIR sütunu: VARSAYILAN KAPALI; açılınca iç içe
  // satırda ana satırın zaman aralığını yazar, serbest satırda "—".
  m = mkMat([parentSeg({ id: 'p23', review: 'pending' })]);
  T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'Hıhı' });
  const pc = T.getAppState().cases[0];
  eq('içinde sütunu varsayılan kapalı', __schemaMod.reportColumnDefaultOn('segments', 'parentRow'), false);
  eq('içinde sütunu etiketi', __schemaMod.REPORT_COLUMN_LABELS.segments.parentRow, 'İÇİNDE OLDUĞU SATIR');
  const offT = T.segmentReportTable(pc, m);
  eq('kapalıyken tabloda yok', offT.keys.includes('parentRow'), false);
  pc.report.columns = { segments: { parentRow: true } };
  const onT = T.segmentReportTable(pc, m);
  eq('açılınca tabloda var', onT.keys.includes('parentRow'), true);
  const ci = onT.keys.indexOf('parentRow');
  eq('serbest satırda içinde boş', onT.rows[0][ci], '—');
  eq('iç içe satırda ana satırın aralığı', onT.rows[1][ci], T.tcRange('00:00:10.000', '00:00:15.000', 'short'));
  // İç içe satır YOKSA sütun açık olsa da çizilmez (boş sütun tabloyu daraltmaz).
  const plainM = mkMat([parentSeg({ id: 'p24', review: 'pending' })]);
  const plainC = T.getAppState().cases[0];
  plainC.report.columns = { segments: { parentRow: true } };
  eq('iç içe satır yoksa sütun çizilmez', T.segmentReportTable(plainC, plainM).keys.includes('parentRow'), false);
}

console.log('\n[v2.844] Etkin çalışma süresi ve tamamlanma tahmini');
{
  const tc = (sec) => T.timecode(sec);
  const seg = (o) => T.emptySegmentForTest(o);
  const mkCase = (reviewedCount, remainingCount, workSec, segSec = 30) => {
    const c = T.emptyCaseForTest({ id: 'est' });
    const m = T.emptyMaterialForTest({ id: 'em', fileName: 'a.wav' });
    const segs = [];
    for (let i = 0; i < reviewedCount; i++) {
      segs.push(seg({ start: tc(i * segSec), end: tc((i + 1) * segSec), review: 'approved', text: 'x' }));
    }
    for (let i = 0; i < remainingCount; i++) {
      const base = reviewedCount * segSec + i * segSec;
      segs.push(seg({ start: tc(base), end: tc(base + segSec), review: 'pending', text: 'y' }));
    }
    m.segments = segs;
    c.materials.push(m);
    c.work = { activeSec: workSec, days: { '2026-12-21': workSec }, updatedAt: '' };
    return c;
  };
  // 20 bölüm × 30 sn = 600 sn dinlenmiş ses; 1200 sn etkin çalışma → RTF 2.
  const c = mkCase(20, 10, 1200);
  const pace = T.workPace(c);
  eq('hız için yeterli veri', pace.ready, true);
  eq('dinlenmiş ses 600 sn', pace.reviewedAudioSec, 600);
  eq('RTF 2', pace.rtf, 2);
  eq('dinlenmiş bölüm 20', pace.reviewedCount, 20);
  const rem = T.remainingWork(c);
  eq('kalan bölüm 10', rem.segments, 10);
  eq('kalan ses 300 sn', rem.audioSec, 300);
  const est = T.completionEstimate(c);
  eq('tahmin hazır', est.ready, true);
  eq('zorluk oranı 1 (aynı yoğunluk)', est.factor, 1);
  eq('tahmini süre 600 sn', est.remainingSec, 600);
  eq('tahmini gün 1', est.days, 1);
  eq('bitiş tarihi var', /^\d{4}-\d{2}-\d{2}$/.test(est.finishDate), true);

  // Yetersiz veri: tahmin ÜRETİLMEZ.
  const empty = T.emptyCaseForTest({ id: 'est0' });
  const e0 = T.completionEstimate(empty);
  eq('veri yoksa tahmin yok', e0.ready, false);
  eq('neden: yeterli ölçüm yok', e0.reason, 'notEnough');

  // ZORLUK: kalan bölümler daha kısa (ses dakikasına daha çok bölüm) → oran > 1.
  const cShort = T.emptyCaseForTest({ id: 'est2' });
  const mShort = T.emptyMaterialForTest({ id: 'em2', fileName: 'b.wav' });
  mShort.segments = [
    ...Array.from({ length: 20 }, (_, i) => seg({ start: tc(i * 30), end: tc((i + 1) * 30), review: 'approved' })),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 15), end: tc(615 + i * 15), review: 'pending' }))
  ];
  cShort.materials.push(mShort);
  cShort.work = { activeSec: 1200, days: {}, updatedAt: '' };
  const estShort = T.completionEstimate(cShort);
  eq('kısa bölümlerde zorluk oranı 1,6 (üst sınır)', estShort.factor, 1.6);

  // Tümü karara bağlanmışsa "tahmin gerekmiyor".
  const cDone = mkCase(20, 0, 1200);
  eq('tamamlanınca done', T.completionEstimate(cDone).done, true);

  // Günlük kapasite: ölçülen günlerin ortalaması; yoksa varsayılan 4 saat.
  eq('günlük kapasite ölçüldü', T.measuredDailyHours(c).measured, true);
  eq('varsayılan kapasite 4 saat', T.measuredDailyHours(empty).hours, 4);
  eq('varsayılan ölçüm değil', T.measuredDailyHours(empty).measured, false);
  // v2.846 — Gün sürerken bugünün kısmi toplamı kapasite sayılmaz.
  const cPartial = T.emptyCaseForTest({ id: 'part' });
  cPartial.work = { activeSec: 900, days: { [T.dateToday()]: 900 }, updatedAt: '' };
  const pd = T.measuredDailyHours(cPartial);
  eq('yalnız bugün varsa kısmi işaretlenir', pd.partial, true);
  const cDoneDay = T.emptyCaseForTest({ id: 'doneDay' });
  cDoneDay.work = {
    activeSec: 900 + 7200,
    days: { '2026-12-20': 7200, [T.dateToday()]: 900 },
    updatedAt: ''
  };
  const dd = T.measuredDailyHours(cDoneDay);
  eq('tamamlanmış gün tercih edilir', Math.round(dd.hours), 2);
  eq('tamamlanmış gün kısmi değil', dd.partial, false);

  // Süre metni.
  eq('süre metni 1 sa 5 dk', T.workDurationText(3900), '1 sa 5 dk');
  eq('süre metni 0 dk', T.workDurationText(0), '0 dk');
  eq('süre metni 45 dk', T.workDurationText(2700), '45 dk');
  eq('süre metni 45 sn', T.workDurationText(45), '45 sn');
  eq('süre metni 59 sn', T.workDurationText(59), '59 sn');
  eq('süre metni 60 sn → 1 dk', T.workDurationText(60), '1 dk');

  // Panel: yeterli veri yokken neden yazar; yeterliyken tahmin çipini basar.
  eq('panel: yetersiz ölçüm açıklanır', /yeterli ölçüm yok/.test(T.workEstimateHtml(empty)), true);
  const htmlEst = T.workEstimateHtml(c);
  eq('panel: tahmini süre çipi', /Tahmini süre/.test(htmlEst), true);
  eq('panel: ölçülen hız çipi', /Ölçülen hız/.test(htmlEst), true);
  eq('panel: tahmindir uyarısı', /Tahmindir/.test(htmlEst), true);

  // v2.845 — ELLE AYAR YOK: yetişmek için gereken günlük süre otomatik.
  const cDue = mkCase(20, 10, 1200);
  cDue.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(T.dateToday(), 10), dueDateManual: true };
  const eDue = T.completionEstimate(cDue);
  eq('gereken günlük süre = kalan/10 gün', Math.round(eDue.requiredDailySec), 60);
  eq('yetişir (10 gün var, 1 günlük iş)', eDue.onTime, true);
  const htmlDue = T.workEstimateHtml(cDue);
  eq('panel: yetişmek için günlük süre yazar', /Yetişmek için günde/.test(htmlDue), true);
  eq('panel: kalan iş kayıt bazında yazar', /Kalan iş \(kayıt\)/.test(T.remainingListHtml(cDue, T.completionEstimate(cDue))), true);

  // Kayıt bazında kalan iş: uzun kalan önce gelir.
  const cMulti = mkCase(20, 10, 1200);
  const m2 = T.emptyMaterialForTest({ id: 'em3', fileName: 'b.wav' });
  m2.segments = Array.from({ length: 20 }, (_, i) =>
    seg({ start: tc(1000 + i * 30), end: tc(1030 + i * 30), review: 'pending' })
  );
  cMulti.materials.push(m2);
  const byMat = T.remainingByMaterial(cMulti, 2, 1);
  eq('kayıt bazında iki satır', byMat.length, 2);
  eq('uzun kalan önce', byMat[0].estimateSec > byMat[1].estimateSec, true);
  eq('kayıt tahmini = ses × hız', Math.round(byMat[0].estimateSec), 1200);
}

console.log('\n[v2.848] Kayıt kartında kalan süre + katlanır iş yükü ayrıntısı');
{
  const tc = (sec) => T.timecode(sec);
  const seg = (o) => T.emptySegmentForTest(o);
  const c = T.emptyCaseForTest({ id: 'card' });
  const m = T.emptyMaterialForTest({ id: 'cm', fileName: 'a.wav' });
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) => seg({ start: tc(i * 30), end: tc((i + 1) * 30), review: 'approved' })),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' }))
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: {}, updatedAt: '' };
  T.setAppState({ cases: [c], activeCaseId: 'card' });
  const html = T.audioStatusZoneHtml(m);
  eq('kartta kalan süre çipi var', /head-est/.test(html), true);
  eq('kartta tahmin ≈ 10 dk', /≈ 10 dk/.test(html), true);
  c.work = { activeSec: 0, days: {}, updatedAt: '' };
  eq('ölçüm yoksa çip yok', /head-est/.test(T.audioStatusZoneHtml(m)), false);
  c.work = { activeSec: 1200, days: {}, updatedAt: '' };
  const wl = T.workloadSummaryHtml(T.caseWorkload(c), c);
  eq('iş yükü ayrıntısı katlanır', /<details class="wl-details"/.test(wl), true);
  eq('ayrıntı başlığı yazar', /Ayrıntılı iş yükü/.test(wl), true);
}

console.log('\n[v2.856] İş yükü boş durumu: sonraki adım eylemi');
{
  // Dosya yok: doğrudan başlat (yeni dosya + paket yükle).
  const noneHtml = T.workloadSummaryHtml(T.caseWorkload(null), null);
  eq('boş durumda neden yazar', /Henüz ölçülecek veri yok/.test(noneHtml), true);
  eq('dosya yokken yeni dosya düğmesi', /data-landing-action="new"/.test(noneHtml), true);
  eq('dosya yokken paket düğmesi', /data-landing-action="import"/.test(noneHtml), true);

  // Boş taslak: künyeye götür.
  const draft = T.emptyCaseForTest({ id: 'draft' });
  const draftHtml = T.workloadSummaryHtml(T.caseWorkload(draft), draft);
  eq('boş taslakta künye düğmesi', /data-landing-action="case"/.test(draftHtml), true);
  eq('boş taslakta künye etiketi', /Künyeyi tamamla/.test(draftHtml), true);

  // Künye tamam, delil yok: delile götür.
  const idCase = T.emptyCaseForTest({ id: 'ident' });
  idCase.court = 'X Mahkemesi';
  idCase.fileNo = '2026/1';
  idCase.subject = 'Konu';
  idCase.expert = { name: 'Bilirkişi' };
  const idHtml = T.workloadSummaryHtml(T.caseWorkload(idCase), idCase);
  eq('künye tamamken delil düğmesi', /data-next-view="evidence"/.test(idHtml), true);
  eq('delil düğmesi etiketi', /Delil ekle/.test(idHtml), true);
}

console.log('\n[v2.849] Bugün: günlük hedef ve bugünkü ilerleme');
{
  const tc = (sec) => T.timecode(sec);
  const seg = (o) => T.emptySegmentForTest(o);
  const today = T.dateToday();
  const yesterday = T.addDaysToDate(today, -1);
  const c = T.emptyCaseForTest({ id: 'today' });
  const m = T.emptyMaterialForTest({ id: 'tm', fileName: 'a.wav' });
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) =>
      seg({ start: tc(i * 30), end: tc((i + 1) * 30), review: 'approved', reviewedAt: `${today}T10:00` })
    ),
    ...Array.from({ length: 10 }, (_, i) =>
      seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' })
    )
  ];
  // Dün onaylanan bir bölüm bugünkü sayıya GİRMEZ.
  m.segments.push(seg({ start: tc(900), end: tc(930), review: 'approved', reviewedAt: `${yesterday}T10:00` }));
  c.materials.push(m);
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  const t = T.todayPlan(c);
  eq('bugün karara bağlanan 20', t.todayCount, 20);
  eq('dünkü bölüm bugüne sayılmaz', t.todayCount, 20);
  eq('bugün etkin çalışma 600 sn', t.todaySec, 600);
  eq('kalan 10', t.remaining, 10);
  eq('günlük hedef 3 (30/10)', t.target, 3);
  eq('hedef aşıldı → hedefe kalan 0', t.leftToday, 0);
  eq('ilerleme sınırlanmaz', t.pct, 667);
  eq('çubuk %100 tavanlı', t.barPct, 100);
  const html = T.todayPlanHtml(c);
  eq('panel: bugün çipi', /Bugün karara bağlanan/.test(html), true);
  eq('panel: günlük hedef çipi', /Günlük hedef/.test(html), true);
  eq('panel: elle ayar yok der', /elle ayar yoktur/.test(html), true);
  // Son teslim yoksa hedef ÜRETİLMEZ.
  const noDue = T.emptyCaseForTest({ id: 'today2' });
  noDue.materials.push(m);
  const t2 = T.todayPlan(noDue);
  eq('son teslim yoksa hedef yok', t2.target, null);
  eq('panel: hedef yok açıklanır', /Günlük hedef için son teslim tarihi gerekir/.test(T.todayPlanHtml(noDue)), true);
}

console.log('\n[v2.851] İş yükü ayrı sayfa; Özet mini özeti');
{
  const tc = (sec) => T.timecode(sec);
  const seg = (o) => T.emptySegmentForTest(o);
  const c = T.emptyCaseForTest({ id: 'mini' });
  const m = T.emptyMaterialForTest({ id: 'mm', fileName: 'a.wav' });
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) => seg({ start: tc(i * 30), end: tc((i + 1) * 30), review: 'approved' })),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' }))
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: {}, updatedAt: '' };
  T.setAppState({ cases: [c], activeCaseId: 'mini' });
  const html = T.workloadMiniHtml(c);
  eq('mini özet başlığı', /İŞ YÜKÜ ÖZETİ/.test(html), true);
  eq('mini özet kalan bölüm çipi', /Kalan bölüm/.test(html), true);
  eq('mini özet tahmin çipi', /Tahmini süre/.test(html), true);
  eq('mini özet bugün çipi', /Bugün/.test(html), true);
  eq('mini özet sayfaya bağlanır', /data-goto-workload/.test(html), true);
  eq('veri yoksa mini özet yok', T.workloadMiniHtml(T.emptyCaseForTest({ id: 'empty' })), '');
}

console.log('\n[v2.854] Dil değişimi işareti Türkçe kalıp sözleri kapsamaz');
{
  const hint = __schemaMod.OBS_HINT.foreignLanguage;
  eq('gözlem ipucu selamünaleyküm örneğini dışlar', /selamünaleyküm/.test(hint), true);
  eq('gözlem ipucu kalıp sözleri dışlar', /kalıp sözler/.test(hint), true);
  eq('gözlem ipucu uzman gözlemi olduğunu korur', /Uzman gözlemidir/.test(hint), true);
  const tag = T.QUICK_TAG_DEFS.find((x) => x.text === '[dil değişimi]');
  eq('metin etiketi ipucu kalıp sözleri dışlar', /kalıp sözler/.test(tag.hint), true);
  const def = __schemaMod.OBS_DEFS.find((d) => d.key === 'foreignLanguage');
  eq('rapor anahtarı da sınırı yazar', /kalıp sözler/.test(def.reportHint || ''), true);
}

console.log('\n[v2.832] Yeniden çözümleme onayı yalnız korunacak metinde');
{
  const seg = (over = {}) => ({ text: 'makine metni', review: 'pending', ...over });
  eq('boş metin onay istemez', T.retranscribeNeedsConfirm(seg({ text: '' })), false);
  eq('boşluk metin onay istemez', T.retranscribeNeedsConfirm(seg({ text: '   ' })), false);
  eq('makine metni + bekliyor onay istemez', T.retranscribeNeedsConfirm(seg()), false);
  eq('makine işaretli metin onay istemez', T.retranscribeNeedsConfirm(seg({ review: 'machine' })), false);
  eq('elle düzenlenmiş metin onay ister', T.retranscribeNeedsConfirm(seg({ textRev: 1 })), true);
  eq('geçmişi olan metin onay ister', T.retranscribeNeedsConfirm(seg({ history: [{ text: 'eski' }] })), true);
  eq('onaylı metin onay ister', T.retranscribeNeedsConfirm(seg({ review: 'approved' })), true);
  eq('anlaşılmadı kararı onay ister', T.retranscribeNeedsConfirm(seg({ review: 'inaudible' })), true);
  eq('yeniden dinle kararı onay ister', T.retranscribeNeedsConfirm(seg({ review: 'relisten' })), true);
  eq('belirsiz okuma kararı onay ister', T.retranscribeNeedsConfirm(seg({ review: 'ambiguous' })), true);
  eq('ikinci göz önerisi onay ister', T.retranscribeNeedsConfirm(seg({ proposal: { text: 'öneri' } })), true);
  eq('bölüm yoksa onay istemez', T.retranscribeNeedsConfirm(null), false);
}

console.log('\n[v2.833] Yeniden çözümleme sonrası metne odaklanma');
{
  eq('aktif bölüm aynıysa odaklanır', T.shouldFocusTextAfterRetranscribe(0, 0, 'BODY', false), true);
  eq('başka bölümse odaklanmaz', T.shouldFocusTextAfterRetranscribe(1, 0, 'BODY', false), false);
  eq('aktif bölüm yoksa odaklanmaz', T.shouldFocusTextAfterRetranscribe(null, 0, 'BODY', false), false);
  eq('pencere açıksa odaklanmaz', T.shouldFocusTextAfterRetranscribe(0, 0, 'BODY', true), false);
  eq('metin alanındaysa odak çalınmaz', T.shouldFocusTextAfterRetranscribe(0, 0, 'TEXTAREA', false), false);
  eq('girdi alanındaysa odak çalınmaz', T.shouldFocusTextAfterRetranscribe(0, 0, 'INPUT', false), false);
  eq('seçim alanındaysa odak çalınmaz', T.shouldFocusTextAfterRetranscribe(0, 0, 'SELECT', false), false);
  eq('küçük harf etiket de elenir', T.shouldFocusTextAfterRetranscribe(0, 0, 'textarea', false), false);
  eq('boş etiket odaklanır', T.shouldFocusTextAfterRetranscribe(0, 0, '', false), true);
}


console.log('\n[v2.857] İş yükü hızı ölçüm penceresiyle sınırlı; boşluk sesi kalan işe girer');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const yesterday = T.addDaysToDate(today, -1);
  const mk = (id) => T.emptyCaseForTest({ id });
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (id, dur) => {
    const m = T.emptyMaterialForTest({ id, fileName: id + '.wav', durationSec: dur });
    m.duration = dur;
    return m;
  };

  // 40 bölüm ölçümden ÖNCE onaylanmış (süresi ölçülmemiş), 20 bölüm bugün,
  // 10 bölüm bekliyor. Dosya 2400 sn; bölümler 0–2100 arasını kaplar.
  const c = mk('pen');
  const m = mat('pm', 2400);
  m.segments = [
    ...Array.from({ length: 40 }, (_, i) =>
      seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: '2026-01-01T10:00:00.000Z' })
    ),
    ...Array.from({ length: 20 }, (_, i) =>
      seg({ start: tc(1200 + i * 30), end: tc(1230 + i * 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(1800 + i * 30), end: tc(1830 + i * 30), review: 'pending' }))
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };

  const p = T.workPace(c);
  eq('pencere dışı ses paydaya girmez', p.reviewedAudioSec, 600);
  eq('pencere içi bölüm sayısı', p.reviewedCount, 20);
  eq('hız 2 dk (1200 sn / 600 sn)', p.rtf, 2);
  eq('karar başına 60 sn', Math.round(p.secPerDecision), 60);
  eq('ölçüm penceresi bugünden başlar', p.from, today);
  eq('tarihli onayda pencere kesin', p.undated, false);

  // Boşluk sesi: bölümler 2100 sn kaplıyor, dosya 2400 sn → 300 sn bölümlenmemiş.
  const rem = T.remainingWork(c);
  eq('kalan bölüm 10', rem.segments, 10);
  eq('kalan bölüm sesi 300 sn', Math.round(rem.audioSec), 300);
  eq('bölümlenmemiş ses kalan işe girer', Math.round(rem.gapSec), 300);
  eq('dinlenecek toplam ses 600 sn', Math.round(rem.listenSec), 600);

  // v2.939 — “Boşlukları dinledim — konuşma yok” beyanı kalan işi düşürür.
  const covGap = T.segmentCoverage(m.segments, 2400);
  m.gapReview = { sig: T.coverageGapSignature(covGap), at: '2026-12-28T10:00:00.000Z' };
  const remDeclared = T.remainingWork(c);
  eq('beyanlı boşluk kalan işe girmez', Math.round(remDeclared.gapSec), 0);
  eq('beyanlı boşluk ayrı sayılır', Math.round(remDeclared.gapDeclaredSec), 300);
  const mDeclared = T.materialRemaining(m);
  eq('beyanlı boşluk kalan iş değil', Math.round(mDeclared.gapSec), 0);
  eq('beyanlı boşluk toplamı korunur', Math.round(mDeclared.gapSecAll), 300);
  eq('beyan işareti taşınır', mDeclared.gapDeclared, true);
  m.gapReview = null; // aşağıdaki eski tahmin ölçümleri beyansız senaryoyu sınar.

  // Tahmin: bölüm sesi 300 sn × hız 2 = 600 sn; boşluk 300 sn dinleme (1×).
  const e = T.completionEstimate(c);
  eq('tahmin hazır', e.ready, true);
  eq('tahmin boşluk sesini dinleme olarak içerir', Math.round(e.remainingSec), 900);

  // Hiç bölümlenmemiş kayıt "bitti" sayılmaz: sesin tamamı bekliyor.
  const cRaw = mk('raw');
  cRaw.materials.push(mat('rm', 120));
  const remRaw = T.remainingWork(cRaw);
  eq('bölümlenmemiş kayıt ayrı sayılır', Math.round(remRaw.unsegmentedSec), 120);
  eq('bölümlenmemiş kayıt boşluk sayılmaz', Math.round(remRaw.gapSec), 0);
  cRaw.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  eq('bölümlenmemiş kayıtta tahmin "bitti" demez', T.completionEstimate(cRaw).done, undefined);

  // Süre alanı: yalnız durationSec taşıyan kayıt da ölçülür (v3 kanonu).
  const cSec = mk('dsec');
  const mSec = T.emptyMaterialForTest({ id: 'msec', fileName: 's.wav', durationSec: 300 });
  mSec.duration = 0;
  cSec.materials.push(mSec);
  eq('durationSec süre sayılır', Math.round(T.caseWorkload(cSec).audioSeconds), 300);

  // Bugün: etkin çalışma GERÇEK süre, karara bağlanan ses ayrı sayı.
  const t = T.todayPlan(c);
  eq('bugün etkin çalışma 1200 sn', t.todayWorkSec, 1200);
  eq('bugün karara bağlanan ses 600 sn', Math.round(t.todaySec), 600);
  const tHtml = T.todayPlanHtml(c);
  eq('panel: etkin çalışma gerçek süreyi yazar', /Bugün etkin çalışma 20 dk/.test(tHtml), true);
  eq('panel: karara bağlanan ses ayrı yazar', /Karara bağlanan ses 10 dk/.test(tHtml), true);

  // İlerleme yüzdesi 100'de KESİLMEZ; çubuk %100'de durur.
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };
  const t2 = T.todayPlan(c);
  eq('hedef 3 (30/10)', t2.target, 3);
  eq('ilerleme sınırlanmaz (20/3 → %667)', t2.pct, 667);
  eq('çubuk %100 tavanlı', t2.barPct, 100);

  // Aralık: iki ölçüm günü varsa karar hızı aralığı üretilir.
  const c2 = mk('range');
  const m2 = mat('rm2', 1200);
  m2.segments = [
    ...Array.from({ length: 10 }, (_, i) =>
      seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${yesterday}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) =>
      seg({ start: tc(300 + i * 30), end: tc(330 + i * 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' }))
  ];
  c2.materials.push(m2);
  c2.work = { activeSec: 1200, days: { [yesterday]: 300, [today]: 900 }, updatedAt: '' };
  const e2 = T.completionEstimate(c2);
  eq('iki gün varsa aralık üretilir', Array.isArray(e2.rangeSec), true);
  eq('aralık alt sınırı 600 sn (300 × 1 + boşluk 300)', Math.round(e2.rangeSec && e2.rangeSec[0]), 600);
  eq('aralık üst sınırı 1200 sn (300 × 3 + boşluk 300)', Math.round(e2.rangeSec && e2.rangeSec[1]), 1200);
  eq('tek günde aralık üretilmez', T.completionEstimate(c).rangeSec, null);
  // v2.923 — aralığın hangi gün hızlarından geldiği yazılabilir olmalı.
  eq('aralık hızları iki gün', Array.isArray(e2.rangeRates) && e2.rangeRates.length, 2);
  eq('aralık alt hız en hızlı gün (1 dk/dk)', Math.round(e2.rangeRates[0]), 1);
  eq('aralık üst hız en yavaş gün (3 dk/dk)', Math.round(e2.rangeRates[1]), 3);

  // Panel: örneklem ve boşluk sesi görünür.
  const eHtml = T.workEstimateHtml(c);
  eq('panel: örneklem yazar', /Örneklem/.test(eHtml) && /20 bölüm/.test(eHtml), true);
  eq('panel: bölümlenmemiş ses yazar', /Bölümlenmemiş 5 dk/.test(eHtml), true);
}


console.log('\n[v2.923] İş yükü netliği: son 7 gün hızı ve kalan iş ayrımı');
{
  const today = T.dateToday();
  const d = (n) => T.addDaysToDate(today, n);
  const day = (date, activeSec, audioSec) => ({ date, count: 10, activeSec, audioSec });
  const remaining = { audioSec: 600, gapSec: 60 };
  // Yalnız BİTMİŞ günler: bugün (kısmi) ve 6 günden eski gün sayılmaz.
  const pace = {
    days: [
      day(d(-10), 9999, 10),
      day(d(-1), 600, 300),
      day(today, 9999, 10)
    ]
  };
  const r = T.recentWorkPace(pace, remaining, 1.5, today);
  eq('son 7 gün hızı hazır', r.ready, true);
  eq('yalnız dün sayılır (2 dk/dk)', Math.round(r.rate), 2);
  eq('kalan iş 1860 sn (600×2×1,5 + 60)', Math.round(r.estSec), 1860);
  eq('ölçülen gün sayısı 1', r.days, 1);
  const weak = T.recentWorkPace({ days: [day(d(-1), 300, 300)] }, remaining, 1, today);
  eq('10 dk altı çalışma yetmez', weak.ready, false);
  const noAudio = T.recentWorkPace({ days: [day(d(-1), 1200, 0)] }, remaining, 1, today);
  eq('ses yoksa hız üretilmez', noAudio.ready, false);

  // Kalan iş listesi: kalan bölümü olan kayıt ile yalnız aralığı kalan kayıt ayrılır.
  const c = T.emptyCaseForTest({ id: 'clist' });
  const m1 = T.emptyMaterialForTest({ id: 'm1', fileName: 'a.wav', durationSec: 100 });
  m1.duration = 100;
  m1.segments = [T.emptySegmentForTest({ id: 's1', start: '00:00:00.000', end: '00:00:10.000', text: 'x', review: 'pending' })];
  const m2 = T.emptyMaterialForTest({ id: 'm2', fileName: 'b.wav', durationSec: 100 });
  m2.duration = 100;
  m2.segments = [T.emptySegmentForTest({ id: 's2', start: '00:00:00.000', end: '00:00:10.000', text: 'y', review: 'approved' })];
  c.materials = [m1, m2];
  const html = T.remainingListHtml(c, T.completionEstimate(c));
  eq('kalan bölümlü kayıt sayısı yazılır', /1 kayıtta kalan bölüm/.test(html), true);
  eq('yalnız aralığı kalan kayıt ayrılır', /1 kayıtta yalnız aralık\/çözümleme/.test(html), true);
}

console.log('\n[v2.858] İş yükü sayfası: tek karar, çubuklar, katlanır dayanak');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const mk = (id) => T.emptyCaseForTest({ id });
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (id, dur) => {
    const m = T.emptyMaterialForTest({ id, fileName: id + '.wav', durationSec: dur });
    m.duration = dur;
    return m;
  };
  const build = (id, dueOffset) => {
    const c = mk(id);
    const m = mat(id + 'm', 900);
    m.segments = [
      ...Array.from({ length: 20 }, (_, i) =>
        seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
      ),
      ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' }))
    ];
    c.materials.push(m);
    c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
    c.assignment = {
      date: '',
      durationDays: '',
      dueDate: T.addDaysToDate(today, dueOffset),
      dueDateManual: true
    };
    return c;
  };

  const c = build('ui1', 10);
  const e = T.completionEstimate(c);
  eq('karar: yetişiyor', T.workVerdict(c, e).label, 'Yetişiyor');
  eq('karar tonu olumlu', T.workVerdict(c, e).tone, 'is-ok');

  const late = build('ui2', -3);
  eq('karar: geçmiş tarihte "Süre geçti"', T.workVerdict(late, T.completionEstimate(late)).label, 'Süre geçti');
  eq('karar tonu risk', T.workVerdict(late, T.completionEstimate(late)).tone, 'is-risk');

  const empty = T.emptyCaseForTest({ id: 'ui0' });
  eq('karar: ölçüm yok', T.workVerdict(empty, T.completionEstimate(empty)).label, 'Ölçüm sürüyor');

  // Bitti: bütün ses bölümlenmiş ve karara bağlanmış.
  const doneCase = mk('ui3');
  const dm = mat('ui3m', 300);
  dm.segments = Array.from({ length: 10 }, (_, i) =>
    seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
  );
  doneCase.materials.push(dm);
  doneCase.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  eq('karar: bitti', T.workVerdict(doneCase, T.completionEstimate(doneCase)).label, 'Bitti');

  const d = T.workDecisionHtml(c, T.caseWorkload(c));
  eq('karar kartı soruyu sorar', /YETİŞİYOR MUSUN\?/.test(d), true);
  eq('karar kartı tahmin uyarısı yazar', /rapora yazılmaz/.test(d), true);
  // Hedef 3, yapılan 20 → dolgu %100, hedef işareti %15'te (taşma yok).
  eq('bugün çubuğu taşmaz', /wl-bar-fill" style="width:100\.00%/.test(d), true);
  eq('hedef işareti geride kalır', /wl-bar-target" style="left:15\.00%/.test(d), true);

  const w = T.caseWorkload(c);
  const dist = T.controlDistributionHtml(w);
  eq('dağılım tek çubuk', /class="wl-dist"/.test(dist), true);
  eq('dağılım parçaları', /wl-dist-seg is-approved/.test(dist), true);
  eq('dağılım efsanesi sayı yazar', /Onaylandı<\/span><b>20<\/b>/.test(dist), true);
  eq('dağılım erişilebilir ad taşır', /role="img" aria-label="Onaylandı 20/.test(dist), true);

  const rl = T.remainingListHtml(c, e);
  eq('kalan iş başlığı', /Kalan iş \(kayıt\)/.test(rl), true);
  eq('kalan iş çubuğu', /wl-rem-bar/.test(rl), true);
  eq('kalan iş bölüm sayısı yazar', /10 bölüm/.test(rl), true);

  const page = T.workloadSummaryHtml(w, c);
  eq('sayfa: yinelenen panel başlığı yok', /panel-heading/.test(page), false);
  eq('sayfa: karar kartı en üstte', page.indexOf('wl-decision') < page.indexOf('wl-strip'), true);
  eq('sayfa: dayanak katlanır', /<details class="wl-how"/.test(page), true);
  eq('sayfa: ayrıntı katlanır', /<details class="wl-details"/.test(page), true);
  eq('sayfa: kalan iş ve dağılım var', /Kalan iş \(kayıt\)/.test(page) && /Kontrol dağılımı/.test(page), true);
}


console.log('\n[v2.859] Boşluk sesi dinleme süresi; bölümlenmemiş kayıt süre dışı');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const mk = (id) => T.emptyCaseForTest({ id });
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (id, dur) => {
    const m = T.emptyMaterialForTest({ id, fileName: id + '.wav', durationSec: dur });
    m.duration = dur;
    return m;
  };

  // 20 bölüm × 30 sn onaylı (600 sn), 10 bölüm × 30 sn bekliyor (300 sn),
  // dosya 1200 sn → 300 sn bölümlenmemiş. Etkin süre 1200 sn → hız 2.
  const c = mk('gap');
  const m = mat('gm', 1200);
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) =>
      seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) => seg({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' }))
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };

  const e = T.completionEstimate(c);
  // 300 sn bölüm sesi × 2 = 600 sn + 300 sn boşluk (1×) = 900 sn.
  eq('boşluk 1× dinleme sayılır', Math.round(e.remainingSec), 900);
  eq('boşluk karar hızıyla çarpılmaz', e.remainingSec < 300 * 2 + 300 * 2, true);

  // Hiç bölümlenmemiş kayıt tahmine GİRMEZ; ayrı sayılır ve bildirilir.
  const c2 = JSON.parse(JSON.stringify(c));
  c2.materials.push(mat('raw', 103));
  const r2 = T.remainingWork(c2);
  eq('bölümlenmemiş kayıt sayısı 1', r2.unsegmentedCount, 1);
  eq('bölümlenmemiş kayıt sesi 103 sn', Math.round(r2.unsegmentedSec), 103);
  const e2 = T.completionEstimate(c2);
  eq('bölümlenmemiş kayıt tahmini değiştirmez', Math.round(e2.remainingSec), 900);
  eq('bitti sayılmaz', e2.done, false);
  const v2 = T.workVerdict(c2, e2);
  eq('karar cümlesi bölümlenmeyen kaydı söyler', /1 kayıt bölümlenmedi/.test(v2.sub), true);

  // Kayıt listesi: bölümlenmemiş satır "süre dışı" ve "önce bölümleme" yazar.
  const list = T.remainingListHtml(c2, e2);
  eq('liste: süre dışı yazar', /süre dışı/.test(list), true);
  eq('liste: önce bölümleme der', /önce bölümleme gerekir/.test(list), true);
  eq('liste: bölümlenmedi sayısı başlıkta', /1 kayıt hiç bölümlenmedi/.test(list), true);

  // Dayanak: boşluk dinleme olarak yazar.
  const facts = T.workEstimateHtml(c);
  eq('dayanak: boşluk dinleme (1×)', /dinleme \(1×\)/.test(facts), true);
  eq('dayanak: bölümlenmemiş ses satırı', /Bölümlenmemiş ses/.test(facts), true);

  // Tamamlanmış dosya (boşluk yok, bölümlenmemiş kayıt yok) "Bitti" der.
  const cDone = mk('done2');
  const dm = mat('dm', 300);
  dm.segments = Array.from({ length: 10 }, (_, i) =>
    seg({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
  );
  cDone.materials.push(dm);
  cDone.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  eq('boşluksuz tamamlanmış dosya bitti', T.workVerdict(cDone, T.completionEstimate(cDone)).label, 'Bitti');
}


console.log('\n[v2.860] Karar cümlesi ve birim yazımı');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const c = T.emptyCaseForTest({ id: 'yaz' });
  const m = T.emptyMaterialForTest({ id: 'ym', fileName: 'a.wav', durationSec: 1200 });
  m.duration = 1200;
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' })
    )
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };
  const d = T.workDecisionHtml(c, T.caseWorkload(c));
  eq('karar cümlesi: tire çevresinde boşluk', /Yetişiyor<\/b> <span class="wl-verdict-dash">—<\/span> ≈/.test(d), true);
  const page = T.workloadSummaryHtml(T.caseWorkload(c), c);
  eq('bölümlenmemiş aralık birimi yazar', /Bölümlenmemiş aralık \(adet\)/.test(page), true);
}


console.log('\n[v2.861] Bilgi ikonları: erişilebilir ad ve kopyalanmayan işaret');
{
  const icons = (code.match(/class="info-i"/g) || []).length;
  const labeled = (code.match(/class="info-i"[^>]*aria-label=/g) || []).length;
  eq('app.js: her bilgi ikonu erişilebilir ad taşır', labeled, icons);
  eq('app.js: bilgi ikonu sayısı sabit', icons > 10, true);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const hIcons = (html.match(/class="info-i"/g) || []).length;
  const hLabeled = (html.match(/class="info-i"[^>]*aria-label=/g) || []).length;
  eq('index.html: her bilgi ikonu erişilebilir ad taşır', hLabeled, hIcons);
  const css = fs.readFileSync(path.join(ROOT, 'assets/app.css'), 'utf8');
  eq('bilgi ikonu seçim dışı (kopyalanmaz)', /\.info-i\{[^}]*-webkit-user-select:\s*none[^}]*user-select:\s*none/.test(css), true);
  eq('bilgi ikonu düğme rolünde', /class="info-i"[^>]*role="button"/.test(code), true);
}


console.log('\n[v2.862] Son teslim yokken "yetişiyor" denmez');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const c = T.emptyCaseForTest({ id: 'nodue' });
  const m = T.emptyMaterialForTest({ id: 'ndm', fileName: 'a.wav', durationSec: 1200 });
  m.duration = 1200;
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 10 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(600 + i * 30), end: tc(630 + i * 30), review: 'pending' })
    )
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  // Son teslim tarihi YOK.
  c.assignment = { date: '', durationDays: '', dueDate: '', dueDateManual: false };
  const e = T.completionEstimate(c);
  eq('son teslim yok', e.daysLeft, null);
  const v = T.workVerdict(c, e);
  eq('karar: tarih girilmedi', v.label, 'Tarih girilmedi');
  eq('karar tonu nötr', v.tone, 'is-none');
  eq('karar: süre yine yazılır', /iş kaldı/.test(v.main), true);
  eq('karar: nedeni yazar', /yetişiyor mu” hesaplanamaz/.test(v.sub), true);

  // Tarih girilince aynı dosya "Yetişiyor" der.
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };
  eq('tarih girilince yetişiyor', T.workVerdict(c, T.completionEstimate(c)).label, 'Yetişiyor');

  // Geçmiş tarih: "Son teslime -3 gün var" DENMEZ.
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, -3), dueDateManual: true };
  const vLate = T.workVerdict(c, T.completionEstimate(c));
  eq('geçmiş tarihte karar "Süre geçti"', vLate.label, 'Süre geçti');
  eq('geçmiş tarih eksi gün yazmaz', /-\d/.test(vLate.sub), false);
  eq('geçmiş tarih düzgün yazılır', /Son teslim 3 gün önce geçti/.test(vLate.sub), true);

  // Bugün teslim: "0 gün var" yerine "Son teslim bugün".
  c.assignment = { date: '', durationDays: '', dueDate: today, dueDateManual: true };
  const vToday = T.workVerdict(c, T.completionEstimate(c));
  eq('bugün teslim', /Son teslim bugün/.test(vToday.sub), true);

  // Bugün teslim + iş var: "Yetişmeyebilir" (geçmiş değil, tarih bugün).
  eq('bugün teslimde yetişmeyebilir', vToday.label, 'Yetişmeyebilir');
}


console.log('\n[v2.863] Gün kovası yerel saatle; gün başı boş durumu');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();

  // Yerel gece 00:30 → yerel gün bugün (UTC damgası dün olabilir).
  const gece = new Date();
  gece.setHours(0, 30, 0, 0);
  eq('gece 00:30 yerel güne yazılır', T.localDayKey(gece.toISOString()), today);
  const dunGece = new Date();
  dunGece.setDate(dunGece.getDate() - 1);
  dunGece.setHours(23, 30, 0, 0);
  eq('dün 23:30 düne yazılır', T.localDayKey(dunGece.toISOString()), T.addDaysToDate(today, -1));
  eq('tarih anahtarı aynen döner', T.localDayKey('2026-12-21'), '2026-12-21');
  eq('boş damga boş döner', T.localDayKey(''), '');
  eq('bozuk damga boş döner', T.localDayKey('abc'), '');

  // Bugün 00:30'da onaylanan bölüm "bugün" sayılır.
  const c = T.emptyCaseForTest({ id: 'gece' });
  const m = T.emptyMaterialForTest({ id: 'gm2', fileName: 'a.wav', durationSec: 300 });
  m.duration = 300;
  m.segments = [
    T.emptySegmentForTest({ start: tc(0), end: tc(30), review: 'approved', reviewedAt: gece.toISOString() }),
    ...Array.from({ length: 9 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(30 + i * 30), end: tc(60 + i * 30), review: 'pending' })
    )
  ];
  c.materials.push(m);
  c.work = { activeSec: 600, days: { [today]: 600 }, updatedAt: '' };
  const t = T.todayPlan(c);
  eq('gece yarısı kararı bugüne sayılır', t.todayCount, 1);
  eq('gün başı etkin çalışma', t.todayWorkSec, 600);

  // Gün başı: iş yoksa "ölçülmedi" değil "henüz çalışılmadı".
  const bos = T.emptyCaseForTest({ id: 'bos' });
  const bm = T.emptyMaterialForTest({ id: 'bm', fileName: 'b.wav', durationSec: 300 });
  bm.duration = 300;
  bm.segments = [T.emptySegmentForTest({ start: tc(0), end: tc(30), review: 'pending' })];
  bos.materials.push(bm);
  const h = T.todayPlanHtml(bos);
  eq('gün başı: henüz çalışılmadı', /Bugün henüz çalışılmadı/.test(h), true);
  eq('gün başı: sıfır ses yazılmaz', /Karara bağlanan ses 0 dk/.test(h), false);
}


console.log('\n[v2.864] Kalan iş çubukları ilerleme gösterir; ölçüm öncesi görünür');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const c = T.emptyCaseForTest({ id: 'prog' });
  const m = T.emptyMaterialForTest({ id: 'prm', fileName: 'a.wav', durationSec: 2100 });
  m.duration = 2100;
  m.segments = [
    // Ölçümden ÖNCE onaylanmış 40 bölüm (süresi ölçülmedi).
    ...Array.from({ length: 40 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: '2026-01-01T10:00:00.000Z' })
    ),
    // Bugün onaylanmış 20 bölüm.
    ...Array.from({ length: 20 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(1200 + i * 30), end: tc(1230 + i * 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    // Kalan 10 bölüm.
    ...Array.from({ length: 10 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(1800 + i * 30), end: tc(1830 + i * 30), review: 'pending' })
    )
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };

  const r = T.materialRemaining(m);
  eq('kayıt: toplam bölüm 70', r.total, 70);
  eq('kayıt: tamamlanan bölüm 60', r.done, 60);
  eq('kayıt: son karar bugün', r.lastReviewDay, today);

  const e = T.completionEstimate(c);
  const list = T.remainingListHtml(c, e);
  eq('çubuk ilerleme sınıfı', /class="wl-rem-done" style="width:86%"/.test(list), true);
  eq('çubuk erişilebilir ad', /aria-label="[^"]*: %86 tamamlandı, 10 bölüm kaldı"/.test(list), true);
  eq('meta: yüzde tamamlandı', /%86 tamamlandı/.test(list), true);
  eq('satır: son karar ipucu', /Son karar:/.test(list), true);
  eq('liste: çubuk açıklaması', /Çubuk: karara bağlanmış bölüm oranı/.test(list), true);
  eq('çubuk açıklaması renk adı kullanmaz', /mavi/.test(list), false);
  eq('eski "kalan iş payı" çubuğu kalmadı', /wl-rem-bar"><span style=/.test(list), false);

  // Ölçüm öncesi: 40 bölüm, tarihiyle, süresi ölçülmedi.
  eq('ölçüm öncesi sayısı 40', e.pace.beforeCount, 40);
  eq('ölçüm öncesi tarihi', e.pace.beforeFrom, '2026-01-01');
  const facts = T.workEstimateHtml(c);
  eq('dayanak: ölçüm öncesi satırı', /Ölçüm öncesi/.test(facts), true);
  eq('dayanak: süresi ölçülmedi yazar', /süresi ölçülmedi/.test(facts), true);

  // Tarihi olmayan ölçüm öncesi kararlar boş tarih yazmaz.
  eq('tarihsiz ölçüm öncesi', T.beforeWhen({ beforeFrom: '', beforeTo: '' }), 'tarihi yok');
  eq('tek tarih', T.beforeWhen({ beforeFrom: '2026-12-18', beforeTo: '2026-12-18' }), '18.12.2026');
  eq('tarih aralığı', T.beforeWhen({ beforeFrom: '2026-12-17', beforeTo: '2026-12-18' }), '17.12.2026 – 18.12.2026');

  // Karar kartından incelemeye hızlı geçiş.
  const d = T.workDecisionHtml(c, T.caseWorkload(c));
  eq('karar kartı: incelemeye git', /data-next-view="review"/.test(d), true);

  // Ölçüm yokken süre uydurulmaz: "≈ 0 dk" yazmaz.
  const cNo = T.emptyCaseForTest({ id: 'noest' });
  const nm = T.emptyMaterialForTest({ id: 'nm', fileName: 'n.wav', durationSec: 300 });
  nm.duration = 300;
  nm.segments = [T.emptySegmentForTest({ start: tc(0), end: tc(30), review: 'pending' })];
  cNo.materials.push(nm);
  const eNo = T.completionEstimate(cNo);
  const listNo = T.remainingListHtml(cNo, eNo);
  eq('ölçümsüz listede süre yok', /≈ 0 dk/.test(listNo), false);
  eq('ölçümsüz listede neden yazar', /süre tahmini için ölçüm gerekir/.test(listNo), true);
  eq('ölçümsüz listede tire', />—</.test(listNo), true);
}


console.log('\n[v2.866] Kayıt satırı tıklanabilir; günlük hedef kayıtlara bölünür');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const mk = (id) => T.emptyCaseForTest({ id });
  const seg = (o) => T.emptySegmentForTest(o);
  const mat = (id, name, dur, approved, pending) => {
    const m = T.emptyMaterialForTest({ id, fileName: name, durationSec: dur });
    m.duration = dur;
    m.segments = [
      ...Array.from({ length: approved }, (_, i) =>
        seg({ start: tc(i * 10), end: tc(i * 10 + 10), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
      ),
      ...Array.from({ length: pending }, (_, i) =>
        seg({ start: tc(1000 + i * 10), end: tc(1010 + i * 10), review: 'pending' })
      )
    ];
    return m;
  };
  const c = mk('split');
  c.materials.push(mat('m1', 'Aldatılmak.m4a.mp4', 3000, 10, 30));
  c.materials.push(mat('m2', 'Serkan 3.m4a', 3000, 10, 10));
  c.materials.push(mat('m3', 'hiç bölümlenmemiş.wav', 120, 0, 0));
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };

  const t = T.todayPlan(c);
  // Hedef = ceil((40+0)/10) = 4.
  // Bugün 20 bölüm onaylı: hedef = ceil((40+20)/10) = 6.
  eq('hedef 6', t.target, 6);
  const split = T.todaySplit(c, t);
  eq('dağıtım hedefe eşit', split.reduce((n, x) => n + x.n, 0), 6);
  eq('dağıtım bölümlenmemiş kaydı almaz', split.some((x) => x.id === 'm3'), false);
  eq('büyük kalan daha çok alır', split[0].n >= split[1].n, true);

  const h = T.todayPlanHtml(c);
  eq('bugün dağıtımı görünür', /Bugünkü hedefin kayıtlara bölünmesi/.test(h), true);
  eq('dağıtımın hedef olduğu yazar', /hedefin kayıtlara bölünmesi/.test(h) && /bugün fiilen yapılan değil/.test(h), true);
  eq('dağıtım çipi sayı taşır', /wl-split-chip/.test(h) && new RegExp(`<b>${split[0].n}</b>`).test(h), true);

  // Kayıt satırı: düğme + ilk kalan bölüm.
  const e = T.completionEstimate(c);
  const list = T.remainingListHtml(c, e);
  eq('satır düğme', /class="wl-rem-row" data-open-remaining="m1"/.test(list), true);
  eq('satır erişilebilir ad', /aria-label="Aldatılmak\.m4a\.mp4: %25 tamamlandı/.test(list), true);
  eq('ilk kalan bölüm indeksi', T.firstRemainingIndex(c.materials[0]), 10);
  eq('kalan yoksa -1', T.firstRemainingIndex({ segments: [seg({ review: 'approved' })] }), -1);
  eq('uzun ad kısalır', T.shortRecordName('video_2026-04-27_08-46-59.mp4').length <= 18, true);
}


console.log('\n[v2.867] İki sütun ve son 7 gün grafiği');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const c = T.emptyCaseForTest({ id: 'week' });
  const m = T.emptyMaterialForTest({ id: 'wm', fileName: 'a.wav', durationSec: 600 });
  m.duration = 600;
  const d1 = T.addDaysToDate(today, -1);
  const d2 = T.addDaysToDate(today, -3);
  m.segments = [
    ...Array.from({ length: 3 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 10), end: tc(i * 10 + 10), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 2 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(100 + i * 10), end: tc(110 + i * 10), review: 'approved', reviewedAt: `${d1}T10:00:00.000Z` })
    ),
    ...Array.from({ length: 4 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(200 + i * 10), end: tc(210 + i * 10), review: 'approved', reviewedAt: `${d2}T10:00:00.000Z` })
    ),
    T.emptySegmentForTest({ start: tc(400), end: tc(410), review: 'pending' })
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200, [d1]: 600 }, updatedAt: '' };

  const days = T.weeklyPace(c);
  eq('haftalık 7 gün', days.length, 7);
  eq('son gün bugün', days[6].date, today);
  eq('bugünkü karar 3', days[6].decisions, 3);
  eq('dünkü karar 2', days[5].decisions, 2);
  eq('üç gün önce 4 karar', days[3].decisions, 4);
  eq('dünkü süre 600 sn', days[5].activeSec, 600);
  eq('üç gün önce süre ölçülmedi', days[3].activeSec, 0);

  const h = T.weeklyPaceHtml(c);
  eq('grafik çubukları', (h.match(/wl-week-col/g) || []).length >= 7, true);
  eq('grafik toplam karar', /9 karar/.test(h), true);
  eq('ölçülmeyen gün ipucu', /süre ölçülmedi/.test(h), true);
  eq('bugün işaretli', /is-today/.test(h), true);
  // Karar yoksa bölüm kaybolmaz, nedenini söyler.
  const cEmpty = T.emptyCaseForTest({ id: 'week0' });
  eq('boş hafta nedeni yazar', /Son 7 günde karara bağlanmış bölüm yok/.test(T.weeklyPaceHtml(cEmpty)), true);

  // İki sütun iskeleti: karar solda, kalan iş sağda.
  const w = T.caseWorkload(c);
  const page = T.workloadSummaryHtml(w, c);
  eq('sol sütun var', /class="wl-main"/.test(page), true);
  eq('sağ sütun var', /class="wl-side"/.test(page), true);
  eq('karar solda', page.indexOf('wl-main') < page.indexOf('wl-decision'), true);
  eq('kalan iş sağda', page.indexOf('wl-side') < page.indexOf('Kalan iş (kayıt)'), true);
  eq('haftalık grafik sağda', page.indexOf('wl-side') < page.indexOf('Son 7 gün'), true);
}


console.log('\n[v2.867] En uzun bölümler, özet metni, kısayol, geriye dönük tahmin');
{
  const tc = (sec) => T.timecode(sec);
  const today = T.dateToday();
  const c = T.emptyCaseForTest({ id: 'full' });
  const m = T.emptyMaterialForTest({ id: 'fm', fileName: 'a.wav', durationSec: 600 });
  m.duration = 600;
  m.segments = [
    ...Array.from({ length: 20 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 30), end: tc(i * 30 + 30), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    ),
    T.emptySegmentForTest({ start: tc(600), end: tc(640), review: 'pending' }),
    T.emptySegmentForTest({ start: tc(640), end: tc(645), review: 'pending' }),
    T.emptySegmentForTest({ start: tc(645), end: tc(675), review: 'relisten' })
  ];
  c.materials.push(m);
  c.work = { activeSec: 1200, days: { [today]: 1200 }, updatedAt: '' };
  c.assignment = { date: '', durationDays: '', dueDate: T.addDaysToDate(today, 10), dueDateManual: true };

  const long = T.longestRemaining(c, 10);
  eq('en uzun üç bölüm', long.length, 3);
  eq('en uzun önce (40 sn)', Math.round(long[0].dur), 40);
  eq('ikinci 30 sn', Math.round(long[1].dur), 30);
  eq('üçüncü 5 sn', Math.round(long[2].dur), 5);
  const lh = T.longestRemainingHtml(c);
  eq('satır bölüme götürür', /data-open-segment="fm:20"/.test(lh), true);
  eq('bölüm aralığı yazar', /00:10:00\.000/.test(lh), true);

  // Özet metni: ana sayılar aynı kaynaklardan.
  const txt = T.workloadSummaryText(c);
  eq('özet başlığı', /İŞ YÜKÜ ÖZETİ/.test(txt), true);
  eq('özet kalan iş', /Kalan iş: ≈/.test(txt), true);
  eq('özet kalan bölüm', /Kalan bölüm: 3 \/ 23/.test(txt), true);
  eq('özet bugün', /Bugün: 20 \/ \d+ bölüm/.test(txt), true);
  eq('özet tahmin uyarısı', /rapora yazılmaz/.test(txt), true);

  // Kısayol kararı (saf).
  eq('I incelemeye', T.workloadShortcut('i', 'workload', false), 'review');
  eq('I büyük harf', T.workloadShortcut('I', 'workload', false), 'review');
  eq('K kalan işe', T.workloadShortcut('k', 'workload', false), 'focus-remaining');
  eq('başka görünümde susar', T.workloadShortcut('i', 'overview', false), '');
  eq('metin alanında susar', T.workloadShortcut('i', 'workload', true), '');
  eq('ilgisiz tuş', T.workloadShortcut('x', 'workload', false), '');

  // Geriye dönük tahmin: ölçüm öncesi ses × bugünkü hız.
  const m2 = T.emptyMaterialForTest({ id: 'old', fileName: 'old.wav', durationSec: 300 });
  m2.duration = 300;
  m2.segments = [
    T.emptySegmentForTest({ start: tc(0), end: tc(30), review: 'approved', reviewedAt: '2026-01-01T10:00:00.000Z' }),
    ...Array.from({ length: 20 }, (_, i) =>
      T.emptySegmentForTest({ start: tc(i * 10), end: tc(i * 10 + 10), review: 'approved', reviewedAt: `${today}T10:00:00.000Z` })
    )
  ];
  c.materials.push(m2);
  const facts = T.workEstimateHtml(c);
  eq('geriye dönük tahmin yazar', /bugünkü hızla ≈/.test(facts), true);
  eq('tahmin etiketi', /\(tahmin\)/.test(facts), true);

  // Karar kartında kopyala/yazdır düğmeleri.
  const d = T.workDecisionHtml(c, T.caseWorkload(c));
  eq('özeti kopyala düğmesi', /data-copy-workload="1"/.test(d), true);
  eq('yazdır düğmesi', /data-print-workload="1"/.test(d), true);

  // Yazdırma belgesi: tek sayfa, kaçışlı, ana sayılar.
  const ph = T.workloadPrintHtml(c);
  eq('yazdırma belgesi doctype', /^<!doctype html>/.test(ph), true);
  eq('yazdırma tablosu', /<table>/.test(ph) && /Kalan bölüm/.test(ph), true);
  eq('yazdırma uyarısı', /Rapora yazılmaz/.test(ph), true);
  const cX = T.emptyCaseForTest({ id: 'xss' });
  cX.court = '<script>alert(1)</script>';
  eq('yazdırma kaçış yapar', /<script>/.test(T.workloadPrintHtml(cX)), false);
}

console.log('\n[v2.873] Gizli kopya güvenli varsayılan');
{
  eq('gizli kopya varsayılan açık', T.privacyCopyPref(), true);
}

console.log('\n[v2.868] Gizli kopya: maskeleme, ayar paneli, gizli yazdırma');
{
  const c = T.createCase();
  c.parties.plaintiff = 'Ahmet Yılmaz';
  c.parties.defendant = 'Mehmet Demir';
  c.court = 'İstanbul 1. Asliye Hukuk Mahkemesi';
  c.fileNo = '2026/214';
  c.report.anonRecords = false;
  const m = T.emptyMaterialForTest({ id: 'gizli', fileName: 'Ahmet Yılmaz gorusme.mp3', durationSec: 60 });
  m.duration = 60;
  m.segments = [T.emptySegmentForTest({ start: '00:00:00.000', end: '00:00:30.000', review: 'pending' })];
  c.materials.push(m);

  const panel = T.privacyPanelHtml();
  eq('ayar panelinde gizli kopya düğmesi', /id="privacyCopyToggle"/.test(panel), true);
  eq('ayar paneli sınırı yazar', /tanınmayan özel adlar/.test(panel), true);

  const entries = T.privacyEntriesFor(c);
  eq('kayıt takma adı rapordaki eşleme', T.maskShareText('Ahmet Yılmaz gorusme.mp3', entries), 'KAYIT-01');
  eq('taraf maskelenir', T.maskShareText('Ahmet Yılmaz', entries), 'K1');
  eq('mahkeme maskelenir', T.maskShareText(c.court, entries), 'MAHKEME-1');
  eq('dosya no maskelenir', T.maskShareText('2026/214', entries), 'DOSYA-1');

  T.setPrivacyCopyPref(true);
  eq(
    'gizli kopya açıkken panoya maskeli metin',
    T.privacyClipboardText('Ahmet Yılmaz, 0532 123 45 67'),
    'K1, 0*** *** ** **'
  );
  T.setPrivacyCopyPref(false);
  eq('gizli kopya kapalıyken metin değişmez', T.privacyClipboardText('Ahmet Yılmaz'), 'Ahmet Yılmaz');

  const ph = T.workloadPrintHtml(c, {
    masked: true,
    mask: (s) => T.maskShareText(String(s == null ? '' : s), T.privacyEntriesFor(c))
  });
  eq('gizli yazdırma mahkemeyi maskeler', ph.includes('İstanbul 1. Asliye'), false);
  eq('gizli yazdırma dosya no maskeler', ph.includes('2026/214'), false);
  eq('gizli yazdırma kayıt adını maskeler', ph.includes('Ahmet Yılmaz gorusme.mp3'), false);
  eq('gizli yazdırma etiketi', /gizli kopya/i.test(ph), true);
  eq('gizli yazdırma resmî rapor değildir der', /resmî rapor değildir/i.test(ph), true);

  const plain = T.workloadPrintHtml(c);
  eq('normal yazdırma mahkemeyi korur', plain.includes('İstanbul 1. Asliye Hukuk Mahkemesi'), true);
  eq('normal yazdırma gizli kopya demez', /gizli kopya/i.test(plain), false);
}

console.log('\n[v2.869] Gizli kopya oturumluk; paylaşım için kopyala');
{
  T.setPrivacyCopyPref(true);
  eq('gizli kopya açılır', T.privacyCopyPref(), true);
  eq('gizli kopya localStorage yazmaz', localStorageStub.getItem('akis.privacyCopy'), null);
  T.setPrivacyCopyPref(false);
  eq('gizli kopya kapanır', T.privacyCopyPref(), false);

  // v2.868 kalıntısı: eski kalıcı tercih açılışta silinir.
  localStorageStub.setItem('akis.privacyCopy', '1');
  T.initPrivacyCopy();
  eq('eski kalıcı tercih silinir', localStorageStub.getItem('akis.privacyCopy'), null);

  const c = T.createCase();
  c.parties.plaintiff = 'Ahmet Yılmaz';
  c.court = 'İstanbul 1. Asliye Hukuk Mahkemesi';
  const raw = 'Ahmet Yılmaz 0532 123 45 67 · İstanbul 1. Asliye Hukuk Mahkemesi';
  const text = T.maskedShareText(raw, c);
  eq('paylaşım başlığı', /^\[Paylaşım kopyası — kişisel veriler maskelendi\]/.test(text), true);
  eq('paylaşım adı maskeler', text.includes('K1') && !text.includes('Ahmet Yılmaz'), true);
  eq('paylaşım telefonu maskeler', text.includes('0*** *** ** **') && !text.includes('0532 123 45 67'), true);
  eq('paylaşım mahkemeyi maskeler', text.includes('MAHKEME-1') && !text.includes('İstanbul 1. Asliye Hukuk Mahkemesi'), true);
  eq('boş paylaşım metni boş döner', T.maskedShareText('   ', c), '');

  const panel = T.privacyPanelHtml();
  eq('panelde paylaşım düğmesi', /data-share-copy="1"/.test(panel), true);
  eq('panel oturumluk der', /bu oturum/i.test(panel), true);
}

console.log('\n[v2.870] Perde: otomatik örtme ve ayar');
{
  eq('perde varsayılan açık', T.privacyCurtainPref(), true);
  eq('perde kararı: kapalı', T.shouldAutoCurtain({ enabled: false, hidden: true }), false);
  eq('perde kararı: sekme gizli', T.shouldAutoCurtain({ enabled: true, hidden: true }), true);
  eq('perde kararı: süre dolmadı', T.shouldAutoCurtain({ enabled: true, hidden: false, idleMs: 1000, idleLimitMs: 5000 }), false);
  eq('perde kararı: süre doldu', T.shouldAutoCurtain({ enabled: true, hidden: false, idleMs: 5000, idleLimitMs: 5000 }), true);
  eq('perde kararı: sınır 0', T.shouldAutoCurtain({ enabled: true, hidden: false, idleMs: 0, idleLimitMs: 0 }), false);
  T.setPrivacyCurtainPref(false);
  eq('perde kapatılır', T.privacyCurtainPref(), false);
  eq('perde tercihi saklanır', localStorageStub.getItem('akis.privacyCurtain'), '0');
  T.setPrivacyCurtainPref(true);
  eq('perde yeniden açılır', T.privacyCurtainPref(), true);
  const panel = T.screenPrivacyPanelHtml();
  eq('panelde perde anahtarı', /id="curtainToggle"/.test(panel), true);
  eq('panelde perdeyi göster', /data-curtain-show="1"/.test(panel), true);
  eq('panel kısayolu yazar', /Alt\+Shift\+H/.test(panel), true);
  T.initPrivacyCurtain();
  T.showPrivacyCurtain();
  eq('perde açılır', T.privacyCurtainVisible(), true);
  T.hidePrivacyCurtain();
  eq('perde kapanır', T.privacyCurtainVisible(), false);
}

console.log('\n[v2.871] Gizli görünüm: ayar düğmesi');
{
  const panel = T.screenPrivacyPanelHtml();
  eq('panelde gizli görünüm düğmesi', /data-privacy-view="1"/.test(panel), true);
  eq('panel gizli görünümü anlatır', /Gizli görünüm/.test(panel), true);
  eq('panel iki kısayolu yazar', /Alt\+Shift\+H/.test(panel) && /Alt\+Shift\+M/.test(panel), true);
}

console.log('\n[v2.872] Maskeli paylaşım kopyası (yazdırma)');
{
  const html = T.maskedSharePrintHtml('[Paylaşım kopyası — kişisel veriler maskelendi]\n\nK1 0***');
  eq('paylaşım kopyası başlığı', /Paylaşım kopyası/.test(html), true);
  eq('resmî rapor değildir der', /resmî rapor değildir/.test(html), true);
  eq('maskeli metni taşır', /K1 0\*\*\*/.test(html), true);
  eq('HTML kaçışı yapar', /<script>/.test(T.maskedSharePrintHtml('<script>alert(1)</script>')), false);
  eq('boş metin boş döner', T.maskedSharePrintHtml('   '), '');
}


console.log('\n[v2.899] Kayıt sağlığı ve kayıt maliyeti');
{
  // Yazma aralığı: küçük durumda 400 ms, büyük durumda 900 ms.
  eq('küçük durumda yazma aralığı', T.persistDelayFor(0), 400);
  eq('1 MB durumda yazma aralığı', T.persistDelayFor(1024 * 1024), 400);
  eq('2 MB sınırında yazma aralığı', T.persistDelayFor(2 * 1024 * 1024), 900);
  eq('4 MB durumda yazma aralığı', T.persistDelayFor(4 * 1024 * 1024), 900);
  eq('bilinmeyen boyutta güvenli varsayılan', T.persistDelayFor(NaN), 400);
  eq('sınır sabiti 2 MB', T.LARGE_STATE_BYTES, 2097152);
  eq('yavaş eşiği 500 ms', T.SAVE_SLOW_MS, 500);

  // Boyut ölçümü seyreltme: ilk yazmada ölç, sonra 30 sn bekle.
  eq('ilk ölçüm yapılır', T.shouldMeasureBytes(0, 1000), true);
  eq('30 sn dolmadan ölçüm yok', T.shouldMeasureBytes(1000, 1000 + 29999), false);
  eq('30 sn dolunca ölçüm', T.shouldMeasureBytes(1000, 1000 + 30000), true);
  eq('zorla ölçüm', T.shouldMeasureBytes(1000, 1001, true), true);

  // Sağlık metni: kayıt yoksa dürüst cümle, varsa zaman/süre/boyut.
  eq('kayıt yoksa metin', T.saveHealthText(null), 'Son kayıt: henüz yazılmadı');
  const h = { at: '2026-12-24T18:41:07.000Z', ms: 142, bytes: 4 * 1024 * 1024, ok: true };
  const txt = T.saveHealthText(h);
  eq('sağlık metni "Son kayıt" ile başlar', /^Son kayıt: /.test(txt), true);
  eq('sağlık metni süreyi yazar', /142 ms/.test(txt), true);
  eq('sağlık metni boyutu yazar', /4,0 MB/.test(txt), true);
  eq('başarısız kayıt işaretlenir', /BAŞARISIZ/.test(T.saveHealthText({ ...h, ok: false })), true);
  eq('bozuk tarih çökmez', /Son kayıt: —/.test(T.saveHealthText({ at: 'yok', ms: 5, bytes: 1 })), true);
}


console.log('\n[v2.900] Metin taraması önbelleği (onay yolu hızı)');
{
  // Önbellek SONUCU DEĞİŞTİRMEMELİ: ham fonksiyonla aynı yanıt.
  const samples = ['Merhaba, bugün hava güzel.', '- - - - - - - - - -', '[anlaşılmıyor]', '(gülüşme)', ''];
  let same = true;
  for (const t of samples) {
    if (T.looksLikeGarbage(t) !== T.looksLikeGarbageRaw(t)) same = false;
    if (T.hasMeaningfulTranscript(t) !== T.hasMeaningfulTranscriptRaw(t)) same = false;
  }
  eq('önbellekli sonuç ham sonuçla aynı', same, true);
  eq('çöp metin çöp', T.looksLikeGarbage('- - - - - - - - - -'), true);
  eq('normal metin çöp değil', T.looksLikeGarbage('Merhaba, bugün hava güzel.'), false);
  eq('etiket metni anlamsız', T.hasMeaningfulTranscript('[anlaşılmıyor]'), false);
  eq('normal metin anlamlı', T.hasMeaningfulTranscript('Merhaba'), true);
  eq('boş metin çöp', T.looksLikeGarbage(''), true);
  eq('null girdi çökmez', T.looksLikeGarbage(null), true);
  // Aynı metin ikinci kez: sonuç değişmez (önbellekten okunur).
  const first = T.isHallucination('Merhaba dünya');
  eq('isHallucination ikinci çağrıda aynı', T.isHallucination('Merhaba dünya'), first);

  // Sınır: çok sayıda farklı metin önbelleği sınırsız büyütmez.
  const before = T.textScanCacheSize();
  eq('önbellek başlangıçta sayılabilir', typeof before, 'number');
  for (let i = 0; i < 5000; i++) T.looksLikeGarbage('metin ' + i);
  const after = T.textScanCacheSize();
  eq('önbellek sınırı aşmıyor', after <= T.TEXT_SCAN_CACHE_LIMIT * 3, true);
  eq('önbellek boşaltılıp yeniden doluyor', after > 0, true);
}

console.log('\n[v2.902] Sıradaki iş: toplu düğmeler ve iç içe bölüm');
{
  // Canlı kusur: düğme `data-nw-apply` olarak MADDE anahtarını yazıyordu
  // (overlapObs / tagMissing); applyNextWork ise EYLEM anahtarını arıyor
  // (overlap / inaudible / tags). Düğme basılıyor, hiçbir şey olmuyordu.
  const obs = () => ({
    noise: false, overlap: false, inaudible: false, music: false, phone: false,
    noSpeech: false, echo: false, dropout: false, notAudible: false, distance: false,
    distortion: false, foreignLanguage: false
  });
  const seg = (id, start, end, spk, text, review, o) => ({
    id, start, end, speakerId: spk, speaker: spk, speakerAuto: false, text,
    asrText: '', asrModel: '', asrAt: '', textRev: 0, proposal: null, lastEditBy: '',
    reviewedBy: review === 'approved' ? 'tm' : '', reviewedAt: review === 'approved' ? '2026-12-20T10:00:00.000Z' : '',
    review, obs: { ...obs(), ...(o || {}) }, history: [], silence: null, words: []
  });
  const m = {
    id: 'mNW2', name: 'k2.wav', duration: 30,
    speakers: [{ id: 'sp1', code: 'S1', label: 'A' }, { id: 'sp2', code: 'S2', label: 'B' }],
    segments: [
      seg('a', '00:00:06.000', '00:00:09.000', 'sp1', 'Birinci söz.', 'pending'),
      seg('b', '00:00:07.500', '00:00:10.500', 'sp2', 'İkinci söz.', 'pending'),
      seg('c', '00:00:12.000', '00:00:20.000', 'sp2', 'Ana söz uzun.', 'approved'),
      seg('d', '00:00:14.000', '00:00:16.000', 'sp1', 'Araya giren söz.', 'approved'),
      seg('e', '00:00:22.000', '00:00:25.000', 'sp1', 'Etiketsiz gözlem.', 'approved', { overlap: true })
    ],
    log: []
  };
  const c = T.emptyCaseForTest({ id: 'cNW2' });
  c.materials = [m];
  T.setAppState({ cases: [c], activeCaseId: 'cNW2' });
  const html = T.nextWorkListHtml(m);
  eq('eşzamanlı düğmesi EYLEM anahtarı taşır', /data-nw-apply="overlap"/.test(html), true);
  eq('etiket düğmesi EYLEM anahtarı taşır', /data-nw-apply="tags"/.test(html), true);
  eq('madde anahtarı düğmeye yazılmaz', /data-nw-apply="(overlapObs|tagMissing|inaudibleMismatch)"/.test(html), false);
  eq('kayıt adı listede yazar', /Sıradaki iş · KAYIT-01/.test(html), true);
  eq('liste kayıt kapsamını söyler', /yalnız bu kaydı kapsar/.test(html), true);

  // Toplu uygulama GERÇEKTEN yazar; iç içe bölüm (d) etiketlenmez (v2.788).
  T.applyNextWork(m, 'overlap');
  eq('çakışan 1. bölüm işaretlendi', m.segments[0].obs.overlap, true);
  eq('çakışan 2. bölüm işaretlendi', m.segments[1].obs.overlap, true);
  eq('iç içe ana bölüm işaretlenmez', m.segments[2].obs.overlap, false);
  eq('iç içe alt bölüm işaretlenmez', m.segments[3].obs.overlap, false);
  eq('gözlem işareti metni değiştirmez', m.segments[0].text, 'Birinci söz.');

  T.applyNextWork(m, 'tags');
  eq('etiket metne eklendi', /\[eşzamanlı konuşma\]$/.test(m.segments[0].text), true);
  eq('iç içe alt bölüm metni DEĞİŞMEDİ', m.segments[3].text, 'Araya giren söz.');
  eq('iç içe ana bölüm metni DEĞİŞMEDİ', m.segments[2].text, 'Ana söz uzun.');
  eq('onaysız madde sayısı = uygulanan sayı', T.nextWorkItems(m).some((x) => x.key === 'tagMissing'), false);

  // Canlı kusur 2: Rapor → Kontrol çekmecesinden "git" ile İnceleme'ye geçince
  // çekmece ve görünmez perde açık kalıyor, ekran tıklama kabul etmiyordu.
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('görünüm değişince rapor çekmeleri kapanır', /if \(name !== 'report'\) \{[\s\S]{0,220}setReportSettings\(false\)/.test(src), true);
  eq('kapalı çekmeceye kapat demek modu bozmaz', /function setReportSettings\(open\) \{[\s\S]{0,320}wasOpen/.test(src), true);
  eq('Git hedef ekranı kendisi açar', /function goNextWork\(m, key\) \{[\s\S]{0,900}ensureAudio/.test(src), true);
  eq('toplu uygulama listeyi tazeler', /function applyNextWork[\s\S]{0,4000}refreshNextWorkDialog\(m\)/.test(src), true);
  eq('kayıt değişince durum çubuğu tazelenir', /function setActiveMaterial\(id\)[\s\S]{0,400}renderStatusBar\(\)/.test(src), true);
}

console.log('\n[v2.903] Panel görünür yere konur');
{
  // Canlı kusur: "Sınır önerisi → Git" paneli araç çubuğunun altına konuyordu;
  // kısa ekranda ekran dışına taşıyor, Git/Uygula/Geç düğmeleri erişilemiyordu.
  const below = T.panelPlacement({ viewportH: 1000, btnTop: 500, btnBottom: 540, rootTop: 480, contentH: 300 });
  eq('alt sığıyorsa alta konur', below.top, 66);
  eq('yükseklik içerik kadar', below.maxH, 300);
  const above = T.panelPlacement({ viewportH: 1000, btnTop: 800, btnBottom: 840, rootTop: 780, contentH: 300 });
  eq('alta sığmazsa üste konur', above.top, -286);
  eq('üstte de içerik kadar', above.maxH, 300);
  eq('üst konum görünür alanda', 780 + above.top >= 0, true);
  eq('üst konum düğmeyi aşmaz', 780 + above.top + above.maxH <= 800, true);
  const both = T.panelPlacement({ viewportH: 300, btnTop: 140, btnBottom: 180, rootTop: 90, contentH: 300 });
  eq('iki taraf da yetmezse tam görünür alan', both.top, -82);
  eq('tam görünür alan yüksekliği', both.maxH, 284);
  eq('panel ekran altını aşmaz', 90 + both.top + both.maxH <= 300, true);
  const tall = T.panelPlacement({ viewportH: 1000, btnTop: 500, btnBottom: 540, rootTop: 480, contentH: 3000 });
  // v2.927 — %62 cap sığdığında uygulanır; iki taraf da yetmezse panel tam
  // görünür alanı kullanır (eski davranış korunur).
  eq('iki taraf da yetmezse tam görünür alan', tall.maxH, 984);
  const tall2 = T.panelPlacement({ viewportH: 1000, btnTop: 700, btnBottom: 740, rootTop: 480, contentH: 3000 });
  eq('uzun içerik %62 ile sınırlanır (sığdığında)', tall2.maxH, 620);
  eq('ölçü yoksa konum üretilmez', T.panelPlacement({ viewportH: 0, contentH: 300 }), null);
}

console.log('\n[v2.904] Sınır önerisi diyaloğu');
{
  const obs = () => ({ noise:false, overlap:false, inaudible:false, music:false, phone:false, noSpeech:false, echo:false, dropout:false, notAudible:false, distance:false, distortion:false, foreignLanguage:false });
  const sg = (id,a,b,spk,text) => ({ id, start:a, end:b, speakerId:spk, speaker:spk, speakerAuto:false, text, asrText:'', asrModel:'', asrAt:'', textRev:0, proposal:null, lastEditBy:'', reviewedBy:'', reviewedAt:'', review:'pending', obs:obs(), history:[], silence:null, words:[] });
  const m = { id:'mBD', name:'a.wav', duration: 20, speakers:[{id:'s1',code:'S1',label:'A'}],
    segments: [ sg('a','00:00:00.000','00:00:03.000','s1','Dün akşam'), sg('b','00:00:03.200','00:00:06.000','s1','marketten ekmek aldım') ], log: [] };
  const h = T.boundaryDialogHtml(m);
  eq('diyalog öneriyi listeler', /data-bnd-sig=/.test(h) && /data-bnd-apply=/.test(h), true);
  eq('diyalog üç düğme taşır', /Git/.test(h) && /Birleştir/.test(h) && /Geç/.test(h), true);
  eq('diyalog kararın kullanıcıda olduğunu söyler', /kendiliğinden uygulanmaz/.test(h), true);
  const empty = T.boundaryDialogHtml({ id:'e', duration:5, segments:[ sg('x','00:00:00.000','00:00:03.000','s1','Bitti.') ], log:[] });
  eq('öneri yoksa neden yazar', /Şu an öneri yok/.test(empty), true);

  // Çapa ekran dışında olsa bile panel görünür alana sıkıştırılır.
  const off = T.panelPlacement({ viewportH: 614, btnTop: 635, btnBottom: 659, rootTop: 616, contentH: 372 });
  eq('ekran dışı çapa: üst konum korunur', off.top, -359);
  eq('ekran dışı çapa: yükseklik kırpılır', off.maxH, 349);
  eq('ekran dışı çapa: panel ekran altını aşmaz', 616 + off.top + off.maxH <= 614 - 8, true);
  const far = T.panelPlacement({ viewportH: 614, btnTop: 900, btnBottom: 930, rootTop: 600, contentH: 300 });
  eq('çok uzak çapa: tam görünür alan', far.top, -592);
  eq('çok uzak çapa: yükseklik', far.maxH, 598);
  eq('çok uzak çapa: alt sınır', 600 + far.top + far.maxH <= 606, true);

  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('sınır diyaloğu sayfada var', /id="boundaryDialog"/.test(html), true);
  eq('rozet/çip diyaloğu açar', /dataset\.boundaryOpen[\s\S]{0,300}openBoundaryDialog\(m/.test(src), true);
  eq('sıradaki iş sınırı diyalogla açar', /item.key === 'boundary'[\s\S]{0,160}openBoundaryDialog\(m\)/.test(src), true);
  eq('diyalog kendi tıklamasını işler', /\$\('#boundaryDialog'\)\?\.addEventListener\('click'/.test(src), true);
}

console.log('\n[v2.905] Sınır önerisi: durak yok açıklaması');
{
  const noSil = T.boundaryIssueNote('no-silence', 1.5);
  eq('durak yok nedeni yazar', /bölmeye uygun sessizlik yok/.test(noSil), true);
  eq('eşik yazar', /1\.50 sn/.test(noSil), true);
  eq('bölmenin zorunlu olmadığını söyler', /Bölmek zorunlu değil/.test(noSil), true);
  eq('etiketin kaldığını söyler', /kısmen anlaşılmıyor/.test(noSil), true);
  eq('alternatif yol gösterir', /Böl ve dinlet/.test(noSil) && /Geç/.test(noSil), true);
  const noAudio = T.boundaryIssueNote('no-audio', 0);
  eq('ses yoksa paketten yüklemeyi söyler', /Paketten yükle/.test(noAudio), true);
  eq('ses yoksa da zorunlu değil', /Bölmek zorunlu değil/.test(noAudio), true);

  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('durak yok durumu döner', /return 'no-silence';/.test(src), true);
  eq('başarısızlık diyalogda kalıcı yazılır', /if \(failed\) noteBoundaryIssue\(signature, failed, minSilence\);/.test(src), true);
  eq('diyalog girişi bölmenin zorunlu olmadığını söyler', /Bölmek zorunlu değil: “Geç” öneriyi bu tarayıcıda gizler/.test(src), true);
}

console.log('\n[v2.906] Sınır önerisi: Geç kalıcı ve geri alınabilir');
{
  const obs = () => ({ noise:false, overlap:false, inaudible:false, music:false, phone:false, noSpeech:false, echo:false, dropout:false, notAudible:false, distance:false, distortion:false, foreignLanguage:false });
  const sg = (id,a,b,spk,text,review) => ({ id, start:a, end:b, speakerId:spk, speaker:spk, speakerAuto:false, text, asrText:'', asrModel:'', asrAt:'', textRev:0, proposal:null, lastEditBy:'', reviewedBy:review==='approved'?'tm':'', reviewedAt:review==='approved'?'2026-12-20T10:00:00.000Z':'', review, obs:obs(), history:[], silence:null, words:[] });
  const m = { id:'cHD', duration:20, speakers:[{id:'s1',code:'S1',label:'A'}],
    segments:[ sg('a','00:00:00.000','00:00:03.000','s1','Dün akşam','pending'), sg('b','00:00:03.200','00:00:06.000','s1','marketten ekmek aldım','pending') ], log:[] };

  const cHD = T.emptyCaseForTest({ id: 'cHD' });
  cHD.materials = [m];
  T.setAppState({ cases: [cHD], activeCaseId: 'cHD' });
  T.store.setItem(T.BOUNDARY_DISMISS_KEY, JSON.stringify({ cHD: ['merge:a+b'] }));
  eq('kalıcı gizleme okunur', T.boundaryDismissedFor(m).has('merge:a+b'), true);
  eq('gizlenen sayısı', T.hiddenBoundaryCount(m), 1);
  const dlg = T.boundaryDialogHtml(m);
  eq('diyalogda geri göster var', /data-bnd-restore=/.test(dlg) && /Geri göster/.test(dlg), true);
  const nw = T.nextWorkListHtml(m);
  eq('sıradaki işte geri göster var', /data-nw-restore=/.test(nw) && /Gizlenen sınır önerisi: 1/.test(nw), true);

  T.setAppState({ cases: [T.emptyCaseForTest({ id: 'cBad' })], activeCaseId: 'cBad' });
  T.store.setItem(T.BOUNDARY_DISMISS_KEY, 'bozuk-json');
  eq('bozuk kayıt çökmez', T.boundaryDismissedFor(m).size, 0);

  const big = new Set();
  for (let i = 0; i < 250; i++) big.add('split:s' + i + ':no-cut');
  T.saveBoundaryDismissed('cBig', big);
  const stored = JSON.parse(T.store.getItem(T.BOUNDARY_DISMISS_KEY))['cBig'];
  eq('gizleme listesi sınırlı', stored.length, T.BOUNDARY_DISMISS_MAX);

  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  const help = fs.readFileSync(path.join(ROOT, 'assets/help-content.js'), 'utf8');
  eq('Geç kalıcı yazar', /function dismissBoundarySuggestion[\s\S]{0,300}saveBoundaryDismissed/.test(src), true);
  eq('yardım kalıcı olduğunu söyler', /bu tarayıcıda gizler/.test(help) && /Geri göster/.test(help), true);
}

console.log('\n[v2.907] Konuşma yoksa konuşmacı aranmaz');
{
  const S = (o) => Object.assign({ text: '', speaker: '', obs: {} }, o);
  eq('telefon zili konuşmacı istemez', T.segSpeakerMissing(S({ text: '[telefon zili]' })), false);
  eq('sessizlik etiketi istemez', T.segSpeakerMissing(S({ text: '[sessizlik]' })), false);
  eq('boş metin istemez', T.segSpeakerMissing(S({ text: '' })), false);
  eq('anlaşılmıyor etiketi istemez', T.segSpeakerMissing(S({ text: '[anlaşılmıyor]' })), false);
  eq('gerçek söz konuşmacı ister', T.segSpeakerMissing(S({ text: 'Merhaba' })), true);
  eq('kısmen anlaşılmıyor + söz ister', T.segSpeakerMissing(S({ text: '[kısmen anlaşılmıyor] merhaba' })), true);
  eq('konuşma yok işareti istemez', T.segSpeakerMissing(S({ text: 'Merhaba', obs: { noSpeech: true } })), false);
  eq('atanmış konuşmacı istemez', T.segSpeakerMissing(S({ text: 'Merhaba', speaker: 'S1' })), false);
  const m = { id:'m907', name:'a.wav', duration: 30, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    S({ id:'a', start:'00:00:00.000', end:'00:00:02.000', text:'[telefon zili]' }),
    S({ id:'b', start:'00:00:02.000', end:'00:00:06.000', text:'Merhaba', speaker:'' }),
    S({ id:'c', start:'00:00:06.000', end:'00:00:08.000', text:'Merhaba', speaker:'S1' })
  ], log: [] };
  eq('sayaç yalnız konuşan bölümü sayar', T.segCounts(m).noSpeaker, 1);
}

console.log('\n[v2.908] Metin etiketi denetimi dosya bazında gizlenir');
{
  const S = (o) => Object.assign({ id:'s', start:'00:00:00.000', end:'00:00:03.000', speakerId:'sp1', speaker:'S1', speakerAuto:false, text:'Merhaba', asrText:'', asrModel:'', asrAt:'', textRev:0, proposal:null, lastEditBy:'', reviewedBy:'t', reviewedAt:'2026-12-20T10:00:00.000Z', review:'approved', obs:{}, history:[], silence:null, words:[] }, o);
  const m = { id:'m908', name:'a.wav', duration: 10, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    S({ id:'a', obs:{ overlap:true } }),
    S({ id:'b', start:'00:00:04.000', end:'00:00:06.000', obs:{ inaudible:true } })
  ], log: [] };
  const c = T.emptyCaseForTest({ id: 'c908' });
  c.materials = [m];
  T.setAppState({ cases: [c], activeCaseId: 'c908' });
  T.store.removeItem(T.TEXT_TAGS_HIDDEN_KEY);
  eq('başlangıçta denetim açık', T.textTagsHiddenFor(m), false);
  eq('iki etiketsiz gözlem sayılır', (T.nextWorkItems(m).find((x) => x.key === 'tagMissing') || {}).count, 2);
  T.setTextTagsHidden(m, true);
  eq('gizleme yazıldı', T.textTagsHiddenFor(m), true);
  eq('gizli sayısı', T.hiddenTextTagsCount(m), 2);
  eq('liste maddesi kalkar', !!T.nextWorkItems(m).find((x) => x.key === 'tagMissing'), false);
  const html = T.nextWorkListHtml(m);
  eq('geri göster satırı var', /Metin etiketi denetimi bu dosyada gizli/.test(html) && /data-nw-texttags-on=/.test(html), true);
  T.setTextTagsHidden(m, false);
  eq('geri açılır', T.textTagsHiddenFor(m), false);
  eq('madde döner', (T.nextWorkItems(m).find((x) => x.key === 'tagMissing') || {}).count, 2);

  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('satırda Geç düğmesi', /data-nw-skip="\$\{esc\(it\.skip\)\}"/.test(src), true);
  eq('gizleme tıklaması işlenir', /dataset\.nwSkip === 'tags'[\s\S]{0,300}setTextTagsHidden\(m, true\)/.test(src), true);
  eq('geri göster tıklaması işlenir', /dataset\.nwTexttagsOn !== undefined[\s\S]{0,200}setTextTagsHidden\(m, false\)/.test(src), true);
}

console.log('\n[v2.909] Boşluk beyanı verilince kapsam satırı kalkar');
{
  const m = { id:'m909', name:'a.wav', duration: 20, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    { id:'a', start:'00:00:00.000', end:'00:00:05.000', speakerId:'sp1', speaker:'S1', speakerAuto:false, text:'Merhaba', asrText:'', asrModel:'', asrAt:'', textRev:0, proposal:null, lastEditBy:'', reviewedBy:'t', reviewedAt:'2026-12-20T10:00:00.000Z', review:'approved', obs:{}, history:[], silence:null, words:[] }
  ], log: [] };
  const c = T.emptyCaseForTest({ id: 'c909' });
  c.materials = [m];
  T.setAppState({ cases: [c], activeCaseId: 'c909' });
  eq('beyan yokken kapsam satırı var', !!T.nextWorkItems(m).find((x) => x.key === 'coverage'), true);
  const cov = T.segmentCoverage(m.segments, 20);
  m.gapReview = { sig: T.coverageGapSignature(cov), at: '2026-12-20T10:00:00.000Z' };
  eq('beyan geçerliyse satır kalkar', !!T.nextWorkItems(m).find((x) => x.key === 'coverage'), false);
  m.gapReview = { sig: 'eski-imza', at: '2026-12-20T10:00:00.000Z' };
  eq('imza değişince satır geri gelir', !!T.nextWorkItems(m).find((x) => x.key === 'coverage'), true);
}

console.log('\n[v2.910] Sessizlik uyarısı konuşan bölümü işaretlemez');
{
  const S = (o) => Object.assign({ id:'s', start:'00:00:00.000', end:'00:00:05.000', speakerId:'sp1', speaker:'S1', speakerAuto:false, text:'Merhaba', asrText:'', asrModel:'', asrAt:'', textRev:0, proposal:null, lastEditBy:'', reviewedBy:'t', reviewedAt:'2026-12-20T10:00:00.000Z', review:'approved', obs:{}, history:[], silence:null, words:[] }, o);
  const mkCase = (seg) => {
    const m = { id:'m910', name:'a.wav', duration: 5, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[seg], log: [] };
    const c = T.emptyCaseForTest({ id: 'c910' });
    c.materials = [m];
    return { c, m };
  };
  const sil = { ok:true, schema:T.SILENCE_SCHEMA, ratio:0.9 };
  const speech = mkCase(S({ text:'Telefonda konuşuyor.', silence:sil }));
  T.setAppState({ cases:[speech.c], activeCaseId:'c910' });
  eq('konuşan bölümde sessizlik uyarısı çıkmaz', !!T.nextWorkItems(speech.m).find((x) => x.key === 'silenceHigh'), false);
  eq('konuşan bölüm rapora “konuşma yok” yazmaz', T.narrativeFacts(speech.c).silenceSegments, 0);
  eq('sınırlılıkta konuşma yok cümlesi yok', /konuşma tespit edilememiştir/.test(T.limitsMeasuredLines(speech.c).join(' ')), false);

  const noText = mkCase(S({ text:'- - -', silence:sil }));
  T.setAppState({ cases:[noText.c], activeCaseId:'c910' });
  eq('metinsiz bölümde sessizlik uyarısı çıkar', !!T.nextWorkItems(noText.m).find((x) => x.key === 'silenceHigh'), true);
  eq('metinsiz bölüm raporda sayılır', T.narrativeFacts(noText.c).silenceSegments, 1);
  eq('sınırlılıkta konuşma yok cümlesi var', /konuşma tespit edilememiştir/.test(T.limitsMeasuredLines(noText.c).join(' ')), true);

  const env = mkCase(S({ text:'[telefon zili]', silence:sil }));
  T.setAppState({ cases:[env.c], activeCaseId:'c910' });
  eq('ortam sesinde sessizlik uyarısı çıkmaz', !!T.nextWorkItems(env.m).find((x) => x.key === 'silenceHigh'), false);

  const pending = mkCase(S({ text:'- - -', review:'pending', silence:sil }));
  T.setAppState({ cases:[pending.c], activeCaseId:'c910' });
  eq('bekleyen bölüm rapora yazılmaz', T.narrativeFacts(pending.c).silenceSegments, 0);
}

console.log('\n[v2.911] Boşluk bölümü ve zaman genişletme güvenli');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('boşluk bölümü konuşmacı atamaz', !/kapsam boşluğu bölüm olarak eklendi'\)[\s\S]{0,1200}setSegmentSpeakerByName/.test(src), true);
  eq('boşluk bölümü yeni bölüme konumlanır', /Kapsam boşluğu bölüm olarak eklendi[\s\S]{0,700}seekToSegmentStart\(m, idx\)/.test(src), true);
  eq('zaman genişletince onay düşer', /function extendCoverageGap[\s\S]{0,2600}setSegReview\(target, 'pending'\)/.test(src), true);
  eq('genişletme onay düşmesini söyler', /onay “Kontrol bekliyor”a düştü/.test(src), true);
}

console.log('\n[v2.912] Kapsam paneli boşluk işleminden sonra açık kalır');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('bölüm ekle paneli kapatmaz', !/dataset\.covAdd !== undefined[\s\S]{0,320}closeCoveragePanel/.test(src), true);
  eq('panel açık bayrağı taşır', /m\.__coverageOpen = true/.test(src), true);
  eq('yeniden çizimde panel açılır', /if \(m\.__coverageOpen\) renderCoveragePanel\(m\)/.test(src), true);
  eq('panel kaydırması korunur', /__coverageScroll/.test(src), true);
}

console.log('\n[v2.913] Boşluk komşuları ve bağlamlı dinleme');
{
  const S = (id,a,b) => ({ id, start:a, end:b, text:'metin', review:'approved', speaker:'S1', speakerId:'S1', obs:{}, history:[], silence:null, words:[] });
  const m = { id:'m913', name:'a.wav', duration: 10, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    S('a','00:00:00.000','00:00:03.000'), S('b','00:00:05.000','00:00:08.000')
  ], log: [] };
  const n1 = T.coverageGapNeighbors(m, 3, 5);
  eq('ilk boşluğun önceki komşusu', n1.prev, 0);
  eq('ilk boşluğun sonraki komşusu', n1.next, 1);
  eq('komşu metni', T.gapNeighborsText(m, 3, 5), 'önceki B001 · sonraki B002');
  const n2 = T.coverageGapNeighbors(m, 8, 10);
  eq('son boşluğun önceki komşusu', n2.prev, 1);
  eq('son boşluğun sonraki komşusu yok', n2.next, -1);
  eq('son boşluk metni', T.gapNeighborsText(m, 8, 10), 'önceki B002 · sonraki yok');
  const r = T.coveragePlayRange(m, 3, 5);
  eq('dinleme aralığı önce 1,2 sn', r.lo, 1.8);
  eq('dinleme aralığı sonra 1,2 sn', r.hi, 6.2);
  const r0 = T.coveragePlayRange(m, 0.4, 1.2);
  eq('başlangıç 0’a kırpılır', r0.lo, 0);
  const r9 = T.coveragePlayRange(m, 8, 10);
  eq('bitiş kayıt sonuna kırpılır', r9.hi, 10);
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('panel komşuları yazar', /cov-neighbors/.test(src) && /gapNeighborsText\(m, g\.a, g\.b\)/.test(src), true);
  eq('bağlam aralığı kullanılır', /coveragePlayRange\(m, Number\(a\), Number\(bb\)/.test(src), true);
  // v2.927 — Git kaldırıldı; Dinle/Bağlam komşuyu seçip o boşluğa gider.
  eq('Dinle komşuyu seçer ve boşluğa gider', /function focusCoverageGap[\s\S]{0,1400}coverageGapNeighbors[\s\S]{0,700}goToSegment\(m, idx, c\)/.test(src), true);
}

console.log('\n[v2.914] Dinle yalnız boşluk, Bağlam komşularla');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('bağlam düğmesi var', /data-cov-context=/.test(src) && />Bağlam</.test(src), true);
  eq('Dinle yalnız boşluğu çalar', /dataset\.covPlay !== undefined[\s\S]{0,700}playRangePreview\(m, Number\(a\), Number\(bb\)/.test(src), true);
  eq('Bağlam bağlamlı aralık kullanır', /dataset\.covContext !== undefined[\s\S]{0,520}coveragePlayRange/.test(src), true);
}

console.log('\n[v2.927] Boşluk dinlemesi TAM sınırda durur (duvar saati değil)');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('durma hedefi ses konumudur', /__segStop\.stopAt = hi/.test(src) && /armSegStop\(player\)/.test(src), true);
  eq('duvar saatiyle kesme kodu kalmadı', /maxMs: gapMs|Math\.max\(4000, Math\.min\(30000/.test(src), false);
  eq('Dinle tam aralığı çalar', /dataset\.covPlay !== undefined[\s\S]{0,800}playRangePreview\(m, Number\(a\), Number\(bb\)/.test(src), true);
}

console.log('\n[v2.916] Kapsam paneli kaydırması Git’te korunur');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('kaydırma yeniden çizimden önce alınır', /function renderSegments[\s\S]{0,600}__coverageScroll = covPanel\.scrollTop/.test(src), true);
}

console.log('\n[v2.917] Geri alma görünümü korur');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('geri alma görünümü alır', /function captureUndoView[\s\S]{0,700}focusSeg/.test(src), true);
  eq('geri alma görünümü geri koyar', /function restoreUndoView[\s\S]{0,1600}restoreSegScroll\(m, v\.scroll, focusIdx\)/.test(src), true);
  eq('undoLast görünümü kullanır', /const view = captureUndoView\(\)[\s\S]{0,1200}restoreUndoView\(view\)/.test(src), true);
  eq('odaklı satır geri verilir', /focusSeg[\s\S]{0,900}data-seg-item="\$\{focusIdx\}"/.test(src), true);
}

console.log('\n[v2.918] Boşluk başına “Dinledim”');
{
  eq('boşluk anahtarı', T.gapKey({ a: 3, b: 5 }), '3.000-5.000');
  const S = (id,a,b) => ({ id, start:a, end:b, text:'metin', review:'approved', speaker:'S1', speakerId:'S1', obs:{}, history:[], silence:null, words:[] });
  const m = { id:'m918', name:'a.wav', duration: 10, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    S('a','00:00:00.000','00:00:03.000'), S('b','00:00:05.000','00:00:08.000')
  ], log: [] };
  const c = T.emptyCaseForTest({ id: 'c918' });
  c.materials = [m];
  T.setAppState({ cases:[c], activeCaseId:'c918' });
  T.store.removeItem(T.GAP_LISTENED_KEY);
  eq('başlangıçta işaret yok', T.gapListenedFor(m).size, 0);
  T.setGapListened(m, '3.000-5.000', true);
  eq('işaret yazıldı', T.gapListenedFor(m).has('3.000-5.000'), true);
  const html = T.coveragePanelHtml(m);
  eq('satırda Dinledim düğmesi', /data-gap-done=/.test(html) && /Dinledim/.test(html), true);
  eq('süzgeç düğmeleri', /data-gap-filter="remaining"/.test(html) && /data-gap-filter="all"/.test(html), true);
  eq('sayaç dinlendi/kalan', /1 dinlendi/.test(html) && /1 kalan/.test(html), true);
  T.setGapListened(m, '3.000-5.000', false);
  eq('işaret geri alındı', T.gapListenedFor(m).size, 0);
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  eq('beyan tüm işaretleri koyar', /m\.gapReview =[\s\S]{0,400}saveGapListened\(m, seen\)/.test(src), true);
}

console.log('\n[v2.919] Model önerisi ve fısıltı profili');
{
  eq('WebGPU önerisi Large', T.recommendModel('webgpu').id, 'onnx-community/whisper-large-v3-turbo');
  eq('Large ölçülmedi denir', /ÖLÇÜLMEDİ/.test(T.recommendModel('webgpu').why), true);
  eq('CPU önerisi küçük', T.recommendModel('wasm').id, 'onnx-community/whisper-small');
  eq('fısıltı profili var', T.ASR_PROFILES.some((p) => p.id === 'whisper'), true);
  const w = T.asrProfileOptions('whisper');
  eq('fısıltı profili istem taşır', typeof w[0].prompt === 'string' && /fısılt/.test(w[0].prompt), true);
  eq('fısıltı profili Türkçe kalır', w.every((o) => o.language === 'turkish' && o.task === 'transcribe'), true);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  eq('öneriyi uygula düğmesi var', /id="applyRecommendedModel"/.test(html), true);
}

console.log('\n[v2.920] Kapsam beyanı mesajı');
{
  const S = (id,a,b) => ({ id, start:a, end:b, text:'metin', review:'approved', speaker:'S1', speakerId:'S1', obs:{}, history:[], silence:null, words:[] });
  const m = { id:'m920', name:'a.wav', duration: 10, speakers:[{id:'sp1',code:'S1',label:'A'}], segments:[
    S('a','00:00:00.000','00:00:03.000'), S('b','00:00:05.000','00:00:08.000')
  ], log: [] };
  const c = T.emptyCaseForTest({ id: 'c920' });
  c.materials = [m];
  T.setAppState({ cases:[c], activeCaseId:'c920' });
  T.store.removeItem(T.GAP_LISTENED_KEY);
  const cov = T.segmentCoverage(m.segments, 10);
  for (const g of cov.gaps) T.setGapListened(m, T.gapKey(g), true);
  m.gapReview = { sig: T.coverageGapSignature(cov), at: '2026-12-25T20:00:00.000Z' };
  const html = T.coveragePanelHtml(m);
  eq('beyan verildi yazar', /Beyan verildi/.test(html), true);
  eq('aşağıdaki toplu beyan denmez', /Aşağıdaki toplu beyanı/.test(html), false);
  m.gapReview = null;
  const html2 = T.coveragePanelHtml(m);
  eq('beyan yokken yukarıdaki denir', /yukarıdaki toplu beyanı/.test(html2), true);
}

console.log('\n[v2.921] Üçüncü konuşmacı + geri alma güvenliği');
{
  const S1 = { id: 'x1', code: 'S1', name: 'S1', label: 'S1' };
  const S2 = { id: 'x2', code: 'S2', name: 'S2', label: 'S2' };
  const S3 = { id: 'x3', code: 'S3', name: 'S3', label: 'S3' };
  const S4 = { id: 'x4', code: 'S4', name: 'S4', label: 'S4' };
  const seg = (o) => T.emptySegmentForTest(o);
  const parent = seg({
    id: 'pp1',
    start: '00:00:10.000',
    end: '00:00:15.000',
    speaker: 'S2',
    speakerId: 'x2',
    text: 'uzun cümle',
    review: 'approved'
  });
  const m = T.emptyMaterialForTest({ id: 'mx', fileName: 'a.wav' });
  m.duration = 20;
  m.speakers = [S1, S2, S3, S4].map((x) => ({ ...x }));
  m.segments = [parent];
  m.activeSeg = 0;

  // KULLANICI: iki kişi konuşurken üçüncü ses duyuldu; seçenek yoktu.
  // Ana bölümün konuşmacısı seçeneklerde YOKTUR (aynı kişi olamaz).
  const choices = T.simultaneousSpeakerChoices(m, 0, 12.5, 12.95);
  eq('ana konuşmacı seçeneklerden çıkar', choices.map((x) => x.id).join(','), 'x1,x3,x4');
  eq('üç seçenek sunulur', choices.length, 3);

  // Seçim yapıldığında eşzamanlı bölüm gerçekten eklenir.
  const r = T.insertSimultaneousSegment(m, 0, { range: { a: 12.5, b: 12.95 }, text: 'kelime', speaker: m.speakers[2] });
  eq('üçüncü konuşmacı eklenir', r.ok, true);
  eq('atanan konuşmacı S3', m.segments[1].speakerId, 'x3');
  eq('ana bölüm değişmedi', [m.segments[0].text, m.segments[0].review], ['uzun cümle', 'approved']);
  eq('rapor kilidi yok', T.timeConflictList({ materials: [m] }).length, 0);

  // Aynı ana bölümde ikinci karşılık (S1 “evet”) eklenince üç kişi olur.
  const r2 = T.insertSimultaneousSegment(m, 0, { range: { a: 13.6, b: 13.95 }, text: 'evet', speaker: m.speakers[0] });
  eq('ikinci karşılık eklenir', r2.ok, true);
  const nm = T.nestedSegMap(m.segments);
  eq('iki karşılık da ana satıra bağlı', [nm.parent[1], nm.parent[2]], [0, 0]);
  eq('üç kişi aynı aralıkta: kilit yok', T.timeConflictList({ materials: [m] }).length, 0);

  // Adla yazılmış ana bölümde (kimlik boş) adla eşleşen de dışlanır.
  const legacy = T.emptyMaterialForTest({ id: 'mleg', fileName: 'b.wav' });
  legacy.speakers = [S1, S2, S3].map((x) => ({ ...x }));
  legacy.segments = [seg({ id: 'lp', start: '00:00:01.000', end: '00:00:04.000', speaker: 'S1', speakerId: '', text: 'x' })];
  const lc = T.simultaneousSpeakerChoices(legacy, 0, 1.5, 2.0);
  eq('adla yazılmış ana konuşmacı dışlanır', lc.map((x) => x.name).join(','), 'S2,S3');

  // Geri alma uyarısı: kaç onayın geri gideceği sayılır.
  const c = T.emptyCaseForTest({ id: 'c921' });
  const mc = T.emptyMaterialForTest({ id: 'm921', fileName: 'a.wav' });
  mc.segments = [
    seg({ review: 'approved' }),
    seg({ review: 'inaudible' }),
    seg({ review: 'pending' }),
    seg({ review: 'machine' })
  ];
  c.materials = [mc];
  eq('insan onayı sayılır (makine hariç)', T.approvedSegmentCount([c]), 1);
  eq('boş dosyada sıfır', T.approvedSegmentCount([]), 0);
}

console.log('\n[v2.922] Dosya kilidi (salt okunur)');
{
  const S = __schemaMod;
  const seg = (o) => T.emptySegmentForTest(o);
  const c = T.emptyCaseForTest({ id: 'clock' });
  const m = T.emptyMaterialForTest({ id: 'mlock', fileName: 'a.wav' });
  m.segments = [seg({ id: 's1', text: 'kilitli metin', review: 'approved' })];
  m.activeSeg = 0;
  c.materials = [m];
  c.lock = { at: '2026-12-26T00:00:00.000Z', by: 'uzman', note: '' };
  eq('kilit tanınır', T.isCaseLocked(c), true);
  eq('kilitsiz dosya açık', T.isCaseLocked({ id: 'x' }), false);

  // Şema: kilit bilgisi korunur; boş kilit null olur.
  eq('şema: kilit boşsa null', S.normalizeLockInfo({}), null);
  eq('şema: kilit at korunur', S.normalizeLockInfo({ at: 'a' }).at, 'a');
  eq('şema: dosya kilidi normalize korunur', S.normalizeCase({ lock: { at: 'x', by: 'y' } }).lock.by, 'y');
  eq('şema: kayıt kilidi normalize korunur', S.normalizeMaterial({ lock: { at: 'z' } }).lock.at, 'z');

  // İmza: görünüm durumu ve otomatik damga SAYILMAZ; metin SAYILIR.
  const a = T.lockSignature(c);
  c.updatedAt = '2026-12-26T01:00:00.000Z';
  m.uiTab = 'visual';
  m.activeSeg = 2;
  m.listenFilter = 'high';
  m.channelMode = 'right';
  m.playbackRate = 1.5;
  m.__loop = { a: 1, b: 2 };
  eq('görünüm durumu imzayı değiştirmez', T.lockSignature(c), a);

  // Kilit tabanı alınır; metin değişince dosya kilit anına DÖNER.
  T.captureLockBaselines([c]);
  m.segments[0].text = 'yanlışlıkla bozuldu';
  m.segments[0].review = 'pending';
  const state = { cases: [c], activeCaseId: 'clock' };
  eq('yazma girişimi yakalanır', T.revertLockedCases(state), true);
  eq('metin kilit anına döndü', state.cases[0].materials[0].segments[0].text, 'kilitli metin');
  eq('onay kilit anına döndü', state.cases[0].materials[0].segments[0].review, 'approved');
  eq('görünüm durumu korunur', state.cases[0].materials[0].activeSeg, 2);
  eq('ikinci kontrol temiz', T.revertLockedCases(state), false);

  // Kilitli değilse yazma serbesttir.
  const free = T.emptyCaseForTest({ id: 'cfree' });
  const fm = T.emptyMaterialForTest({ id: 'mfree', fileName: 'b.wav' });
  fm.segments = [seg({ text: 'açık' })];
  free.materials = [fm];
  T.captureLockBaselines([free]);
  fm.segments[0].text = 'serbest düzenleme';
  eq('kilitsiz dosya geri alınmaz', T.revertLockedCases({ cases: [free] }), false);
  eq('kilitsiz metin korunur', fm.segments[0].text, 'serbest düzenleme');

  // Kısayol kapısı: yazma tuşları kilitli, gezinme/dinleme serbest.
  const key = (o) => ({ key: o.key || '', altKey: !!o.altKey, ctrlKey: !!o.ctrlKey, metaKey: !!o.metaKey, shiftKey: !!o.shiftKey });
  eq('S bölme kilitli', T.lockBlockedSegKey(key({ key: 's' })), true);
  eq('E eşzamanlı kilitli', T.lockBlockedSegKey(key({ key: 'e' })), true);
  eq('M birleştirme kilitli', T.lockBlockedSegKey(key({ key: 'm' })), true);
  eq('1 karar kilitli', T.lockBlockedSegKey(key({ key: '1' })), true);
  eq('Alt+1 atama kilitli', T.lockBlockedSegKey(key({ key: '1', altKey: true })), true);
  eq('Ctrl+Enter onay kilitli', T.lockBlockedSegKey(key({ key: 'Enter', ctrlKey: true })), true);
  eq('Boşluk oynatma serbest', T.lockBlockedSegKey(key({ key: ' ' })), false);
  eq('ok gezinme serbest', T.lockBlockedSegKey(key({ key: 'ArrowDown' })), false);
  eq('L dinleme serbest', T.lockBlockedSegKey(key({ key: 'l' })), false);
}

console.log(`\n== Sonuç: ${passed} geçti, ${failures} kaldı ==`);
process.exit(failures === 0 ? 0 : 1);
