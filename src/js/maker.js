import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx'

export function mountMaker(api, user, mode = 'maker') {
  let apiClient = api;
  let currentUser = user;

  window["loadApplications"] = loadApplications;
  window["saveApplications"] = saveApplications;
  window["resetDemoState"] = resetDemoState;
  window["getConfiguredFlaggedDocKeys"] = getConfiguredFlaggedDocKeys;
  window["getEffectiveValidations"] = getEffectiveValidations;
  window["getDocState"] = getDocState;
  window["getFilteredApps"] = getFilteredApps;
  window["workflowStatusLabel"] = workflowStatusLabel;
  window["completionOutcomeLabel"] = completionOutcomeLabel;
  window["formatDateTime"] = formatDateTime;
  window["completionDateTimeLabel"] = completionDateTimeLabel;
  window["rejectionReasonLabel"] = rejectionReasonLabel;
  window["branchDisplayName"] = branchDisplayName;
  window["finnOneStatusLabel"] = finnOneStatusLabel;
  window["aiProcessingCountLabel"] = aiProcessingCountLabel;
  window["rejectionDateTimeLabel"] = rejectionDateTimeLabel;
  window["makerCommentLabel"] = makerCommentLabel;
  window["checkerCommentLabel"] = checkerCommentLabel;
  window["flaggedBadgeHtml"] = flaggedBadgeHtml;
  window["statusBadgeHtml"] = statusBadgeHtml;
  window["renderResults"] = renderResults;
  window["updateStatusCounts"] = updateStatusCounts;
  window["clearFilters"] = clearFilters;
  window["openDetailPanel"] = openDetailPanel;
  window["closeDetailPanel"] = closeDetailPanel;
  window["statusLabel"] = statusLabel;
  window["renderDecisionCard"] = renderDecisionCard;
  window["docCardHtml"] = docCardHtml;
  window["renderDocList"] = renderDocList;
  window["openDocModal"] = openDocModal;
  window["openDocModalAt"] = openDocModalAt;
  window["closeDocModal"] = closeDocModal;
  window["aiRejectionDraft"] = aiRejectionDraft;
  window["showOverallApproveModal"] = showOverallApproveModal;
  window["closeOverallApproveModal"] = closeOverallApproveModal;
  window["confirmOverallApprove"] = confirmOverallApprove;
  window["showOverallRejectModal"] = showOverallRejectModal;
  window["closeOverallRejectModal"] = closeOverallRejectModal;
  window["confirmOverallReject"] = confirmOverallReject;
  window["updateCheckerStatus"] = updateCheckerStatus;
  window["renderViewer"] = renderViewer;
  window["viewerZoom"] = viewerZoom;
  window["viewerResetZoom"] = viewerResetZoom;
  window["applyViewerZoom"] = applyViewerZoom;
  window["viewerToggleFullscreen"] = viewerToggleFullscreen;
  window["viewerDownload"] = viewerDownload;
  window["toast"] = toast;
  window["toggleExportMenu"] = toggleExportMenu;
  window["fileStamp"] = fileStamp;
  window["exportContext"] = exportContext;
  window["exportResultsPDF"] = exportResultsPDF;
  window["exportResultsExcel"] = exportResultsExcel;

// ============================================================
// MOCK DATA
// ============================================================
// Scope: Sukkuk only (per Excel, ~75-80% of all PF volume).
// Sub-products: Standard, Top-Up / Consolidation, Debt Settlement, PDC.
const SCREEN_MODE = mode;
const STORAGE_KEY = 'adib-sukkuk-workflow-v11';
const INITIAL_APPLICATIONS = [
  {
    "pk": "APP#SAK-2026-014452",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014452",
    "customerName": "Ahmed Mohammed Al Mansoori",
    "emiratesId": "784-1990-1234567-1",
    "subProduct": "Standard",
    "branchId": "BR-101",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Aisha Rahman",
    "applicationCreatedAt": null,
    "firstReceivedAt": "14 May 2026, 10:34 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 2,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-09T10:07:00",
    "aiCompletedAt": "2026-05-09T10:07:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 3,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014563",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014563",
    "customerName": "Fatima Khaled Al Shamsi",
    "emiratesId": "784-1988-9876543-2",
    "subProduct": "Top-Up",
    "branchId": "BR-102",
    "branchName": "Dubai Deira Branch",
    "submittedByName": "Zainab Noor",
    "applicationCreatedAt": null,
    "firstReceivedAt": "14 May 2026, 9:19 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-10T11:14:00",
    "aiCompletedAt": "2026-05-10T11:14:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014689",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014689",
    "customerName": "Khalid Rashid Al Nuaimi",
    "emiratesId": "784-1992-4567890-3",
    "subProduct": "Standard",
    "branchId": "BR-103",
    "branchName": "Sharjah King Faisal Branch",
    "submittedByName": "Hassan Ali",
    "applicationCreatedAt": null,
    "firstReceivedAt": "13 May 2026, 2:02 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-11T12:21:00",
    "aiCompletedAt": "2026-05-11T12:21:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014568",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014568",
    "customerName": "Mariam Saeed Al Maktoum",
    "emiratesId": "784-1995-1112223-4",
    "subProduct": "Debt Settlement",
    "branchId": "BR-104",
    "branchName": "Al Ain Town Centre Branch",
    "submittedByName": "Noor Fatima",
    "applicationCreatedAt": null,
    "firstReceivedAt": "13 May 2026, 01:19 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-12T13:28:00",
    "aiCompletedAt": "2026-05-12T13:28:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014576",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014576",
    "customerName": "Yousef Hamad Al Falasi",
    "emiratesId": "784-1987-3334445-5",
    "subProduct": "Top-Up",
    "branchId": "BR-105",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Sara Khan",
    "applicationCreatedAt": null,
    "firstReceivedAt": "13 May 2026, 11:47 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-13T14:35:00",
    "aiCompletedAt": "2026-05-13T14:35:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor approved and sent the case to Checker.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": "2026-05-13T12:16:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014581",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014581",
    "customerName": "Sara Ali Al Hashimi",
    "emiratesId": "784-1991-5556667-6",
    "subProduct": "PDC",
    "branchId": "BR-106",
    "branchName": "Dubai Mall Branch",
    "submittedByName": "Omar Hussain",
    "applicationCreatedAt": null,
    "firstReceivedAt": "13 May 2026, 09:12 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-14T15:42:00",
    "aiCompletedAt": "2026-05-14T15:42:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "rejected",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor noted unresolved validation discrepancies across the Emirates ID, Sukuk Certificate, Security Cheque and Processing Fee Form.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 4,
    "failedRuleCodes": [],
    "outcome": "rejected",
    "completedAt": "2026-05-13T10:34:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014622",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014622",
    "customerName": "Omar Khalifa Al Suwaidi",
    "emiratesId": "784-1993-7778889-7",
    "subProduct": "Standard",
    "branchId": "BR-107",
    "branchName": "Sharjah King Faisal Branch",
    "submittedByName": "Maya Joseph",
    "applicationCreatedAt": null,
    "firstReceivedAt": "13 May 2026, 08:45 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-08T16:49:00",
    "aiCompletedAt": "2026-05-08T16:49:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014701",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014701",
    "customerName": "Layla Mohammed Al Zaabi",
    "emiratesId": "784-1989-2223334-8",
    "subProduct": "Debt Settlement",
    "branchId": "BR-108",
    "branchName": "Al Ain Town Centre Branch",
    "submittedByName": "Bilal Ahmed",
    "applicationCreatedAt": null,
    "firstReceivedAt": "12 May 2026, 03:21 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-09T09:56:00",
    "aiCompletedAt": "2026-05-09T09:56:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 2,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014728",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014728",
    "customerName": "Hassan Abdullah Al Ketbi",
    "emiratesId": "784-1986-4448891-9",
    "subProduct": "Standard",
    "branchId": "BR-109",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Meera Shah",
    "applicationCreatedAt": null,
    "firstReceivedAt": "12 May 2026, 01:55 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-10T10:03:00",
    "aiCompletedAt": "2026-05-10T10:03:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014744",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014744",
    "customerName": "Reem Nasser Al Ameri",
    "emiratesId": "784-1994-2221187-0",
    "subProduct": "Top-Up",
    "branchId": "BR-110",
    "branchName": "Dubai Jumeirah Branch",
    "submittedByName": "Adeel Siddiqui",
    "applicationCreatedAt": null,
    "firstReceivedAt": "12 May 2026, 12:07 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-11T11:10:00",
    "aiCompletedAt": "2026-05-11T11:10:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014759",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014759",
    "customerName": "Noura Salem Al Qasimi",
    "emiratesId": "784-1996-0099887-3",
    "subProduct": "PDC",
    "branchId": "BR-111",
    "branchName": "Sharjah King Faisal Branch",
    "submittedByName": "Rabia Malik",
    "applicationCreatedAt": null,
    "firstReceivedAt": "12 May 2026, 10:26 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-12T12:17:00",
    "aiCompletedAt": "2026-05-12T12:17:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor approved and sent the case to Checker.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": "2026-05-12T12:05:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014803",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014803",
    "customerName": "Mohammed Tariq Al Blooshi",
    "emiratesId": "784-1985-7654321-4",
    "subProduct": "Debt Settlement",
    "branchId": "BR-112",
    "branchName": "Dubai Deira Branch",
    "submittedByName": "Kiran Thomas",
    "applicationCreatedAt": null,
    "firstReceivedAt": "11 May 2026, 04:42 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-13T13:24:00",
    "aiCompletedAt": "2026-05-13T13:24:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "rejected",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor rejected the case because the financed amount and customer liability records did not reconcile with FinOne.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 3,
    "failedRuleCodes": [],
    "outcome": "rejected",
    "completedAt": "2026-05-11T17:35:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014817",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014817",
    "customerName": "Huda Faisal Al Mazrouei",
    "emiratesId": "784-1997-1029384-5",
    "subProduct": "Standard",
    "branchId": "BR-113",
    "branchName": "Ras Al Khaimah Branch",
    "submittedByName": "Yasmin Ali",
    "applicationCreatedAt": null,
    "firstReceivedAt": "11 May 2026, 03:38 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-14T14:31:00",
    "aiCompletedAt": "2026-05-14T14:31:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014835",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014835",
    "customerName": "Saeed Ali Al Darmaki",
    "emiratesId": "784-1991-5647382-6",
    "subProduct": "Top-Up",
    "branchId": "BR-114",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Tariq Mahmood",
    "applicationCreatedAt": null,
    "firstReceivedAt": "11 May 2026, 02:11 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-08T15:38:00",
    "aiCompletedAt": "2026-05-08T15:38:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Aisha Rahman",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 2,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014846",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014846",
    "customerName": "Amna Khalifa Al Neyadi",
    "emiratesId": "784-1998-9182736-7",
    "subProduct": "Standard",
    "branchId": "BR-115",
    "branchName": "Fujairah Branch",
    "submittedByName": "Dina Nabil",
    "applicationCreatedAt": null,
    "firstReceivedAt": "11 May 2026, 12:48 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "PENDING_ASSIGNMENT",
    "stageChangedAt": "2026-05-09T16:45:00",
    "aiCompletedAt": "2026-05-09T16:45:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": null,
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014852",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014852",
    "customerName": "Rashid Mubarak Al Kaabi",
    "emiratesId": "784-1984-8273645-8",
    "subProduct": "PDC",
    "branchId": "BR-116",
    "branchName": "Dubai Mall Branch",
    "submittedByName": "Asim Khan",
    "applicationCreatedAt": null,
    "firstReceivedAt": "11 May 2026, 11:05 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-10T09:52:00",
    "aiCompletedAt": "2026-05-10T09:52:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor approved and sent the case to Checker.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": "2026-05-11T12:02:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014869",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014869",
    "customerName": "Salama Hamad Al Muhairi",
    "emiratesId": "784-1990-6677889-9",
    "subProduct": "Debt Settlement",
    "branchId": "BR-117",
    "branchName": "Al Ain Town Centre Branch",
    "submittedByName": "Mona Farouk",
    "applicationCreatedAt": null,
    "firstReceivedAt": "10 May 2026, 04:19 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-11T10:59:00",
    "aiCompletedAt": "2026-05-11T10:59:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Aisha Rahman",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014877",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014877",
    "customerName": "Ali Sultan Al Shehhi",
    "emiratesId": "784-1989-5544332-1",
    "subProduct": "Standard",
    "branchId": "BR-118",
    "branchName": "Ras Al Khaimah Branch",
    "submittedByName": "Rania Habib",
    "applicationCreatedAt": null,
    "firstReceivedAt": "10 May 2026, 02:30 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "MAKER_REVIEW",
    "stageChangedAt": "2026-05-12T11:06:00",
    "aiCompletedAt": "2026-05-12T11:06:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 3,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014889",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014889",
    "customerName": "Mahra Saif Al Tunaiji",
    "emiratesId": "784-1993-3344556-2",
    "subProduct": "Top-Up",
    "branchId": "BR-119",
    "branchName": "Sharjah King Faisal Branch",
    "submittedByName": "Ibrahim Noor",
    "applicationCreatedAt": null,
    "firstReceivedAt": "10 May 2026, 12:17 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-13T12:13:00",
    "aiCompletedAt": "2026-05-13T12:13:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor approved and sent the case to Checker.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": "2026-05-10T13:04:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014901",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014901",
    "customerName": "Abdullah Hamdan Al Marri",
    "emiratesId": "784-1983-7788991-3",
    "subProduct": "Debt Settlement",
    "branchId": "BR-120",
    "branchName": "Dubai Jumeirah Branch",
    "submittedByName": "Shazia Ahmed",
    "applicationCreatedAt": null,
    "firstReceivedAt": "10 May 2026, 10:41 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-14T13:20:00",
    "aiCompletedAt": "2026-05-14T13:20:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Aisha Rahman",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "rejected",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor comments: Debt settlement documents were incomplete and the liability closure confirmation was not available.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 2,
    "failedRuleCodes": [],
    "outcome": "rejected",
    "completedAt": "2026-05-10T11:30:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014916",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014916",
    "customerName": "Latifa Rashid Al Mansouri",
    "emiratesId": "784-1999-1212121-4",
    "subProduct": "Standard",
    "branchId": "BR-121",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Hina Qureshi",
    "applicationCreatedAt": null,
    "firstReceivedAt": "09 May 2026, 04:07 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "MAKER_REVIEW",
    "stageChangedAt": "2026-05-08T14:27:00",
    "aiCompletedAt": "2026-05-08T14:27:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014932",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014932",
    "customerName": "Majid Saeed Al Hosani",
    "emiratesId": "784-1988-3434343-5",
    "subProduct": "PDC",
    "branchId": "BR-122",
    "branchName": "Fujairah Branch",
    "submittedByName": "Naveed Akram",
    "applicationCreatedAt": null,
    "firstReceivedAt": "09 May 2026, 02:54 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "CHECKER_REVIEW",
    "stageChangedAt": "2026-05-09T15:34:00",
    "aiCompletedAt": "2026-05-09T15:34:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": null,
    "finnOneStatus": "Checker Stage",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014948",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014948",
    "customerName": "Alya Mohammed Al Falahi",
    "emiratesId": "784-1996-5656565-6",
    "subProduct": "Top-Up",
    "branchId": "BR-123",
    "branchName": "Dubai Deira Branch",
    "submittedByName": "Sana Shah",
    "applicationCreatedAt": null,
    "firstReceivedAt": "09 May 2026, 11:32 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "MAKER_REVIEW",
    "stageChangedAt": "2026-05-10T16:41:00",
    "aiCompletedAt": "2026-05-10T16:41:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Aisha Rahman",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 2,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014965",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014965",
    "customerName": "Hamdan Nasser Al Shamsi",
    "emiratesId": "784-1982-7878787-7",
    "subProduct": "Standard",
    "branchId": "BR-124",
    "branchName": "Dubai Mall Branch",
    "submittedByName": "Fahad Saleem",
    "applicationCreatedAt": null,
    "firstReceivedAt": "08 May 2026, 03:18 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-11T09:48:00",
    "aiCompletedAt": "2026-05-11T09:48:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Mariam Khalid",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "approved",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor approved and sent the case to Checker.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 0,
    "failedRuleCodes": [],
    "outcome": "accepted",
    "completedAt": "2026-05-08T16:07:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014981",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014981",
    "customerName": "Maryam Ali Al Otaiba",
    "emiratesId": "784-1995-9090909-8",
    "subProduct": "Debt Settlement",
    "branchId": "BR-125",
    "branchName": "Ras Al Khaimah Branch",
    "submittedByName": "Priya Menon",
    "applicationCreatedAt": null,
    "firstReceivedAt": "08 May 2026, 12:36 PM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "MAKER_REVIEW",
    "stageChangedAt": "2026-05-12T10:55:00",
    "aiCompletedAt": "2026-05-12T10:55:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Faisal Qureshi",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": null,
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": null,
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 1,
    "failedRuleCodes": [],
    "outcome": null,
    "completedAt": null,
    "finnOneStatus": "In Process",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  },
  {
    "pk": "APP#SAK-2026-014997",
    "id": "CASE",
    "itemType": "Case",
    "schemaVersion": 1,
    "applicationId": "SAK-2026-014997",
    "customerName": "Sultan Khalifa Al Nahyan",
    "emiratesId": "784-1981-2468246-9",
    "subProduct": "Top-Up",
    "branchId": "BR-126",
    "branchName": "Abu Dhabi Main Branch",
    "submittedByName": "Imran Saeed",
    "applicationCreatedAt": null,
    "firstReceivedAt": "08 May 2026, 09:44 AM",
    "latestIntakeVersion": null,
    "latestRunId": null,
    "aiRunCount": 1,
    "stage": "COMPLETED",
    "stageChangedAt": "2026-05-13T11:02:00",
    "aiCompletedAt": "2026-05-13T11:02:00",
    "leadNotifiedAt": null,
    "makerNotifiedAt": null,
    "lastEventAt": null,
    "assignedMakerOid": null,
    "assignedMakerName": "Aisha Rahman",
    "assignedAt": null,
    "assignedByOid": null,
    "makerDecision": "rejected",
    "makerDecidedAt": null,
    "makerDecidedByOid": null,
    "makerComment": "RFO Processor comments: Multiple resubmissions failed automated checks; customer documentation did not reconcile with FinOne approval details.",
    "rejectionReasonCodes": [],
    "flaggedDocumentCount": 5,
    "failedRuleCodes": [],
    "outcome": "rejected",
    "completedAt": "2026-05-08T10:52:00",
    "finnOneStatus": "Completed",
    "finnOneStatusSource": null,
    "finnOneStatusAt": null,
    "assignedCheckerOid": null,
    "assignedCheckerName": null,
    "checkerDecision": null,
    "checkerDecidedAt": null,
    "checkerComment": null,
    "finnOneStage": null,
    "syncState": null,
    "lastSyncedAt": null,
    "rpaWriteback": null
  }
];

function normalizeMakerApplication(app) {
  const fields = [
    'pk', 'id', 'itemType', 'schemaVersion', 'applicationId', 'customerName',
    'emiratesId', 'subProduct', 'branchId', 'branchName', 'submittedById',
    'submittedByName', 'applicationCreatedAt', 'firstReceivedAt',
    'latestIntakeVersion', 'latestRunId', 'aiRunCount', 'stage',
    'stageChangedAt', 'aiCompletedAt', 'leadNotifiedAt', 'makerNotifiedAt',
    'lastEventAt', 'assignedMakerOid', 'assignedMakerName', 'assignedAt',
    'assignedByOid', 'makerDecision', 'makerDecidedAt', 'makerDecidedByOid',
    'makerComment', 'rejectionReasonCodes', 'flaggedDocumentCount',
    'failedRuleCodes', 'outcome', 'completedAt', 'finnOneStatus',
    'finnOneStatusSource', 'finnOneStatusAt', 'assignedCheckerOid',
    'assignedCheckerName', 'checkerDecision', 'checkerDecidedAt',
    'checkerComment', 'finnOneStage', 'syncState', 'lastSyncedAt',
    'rpaWriteback'
  ];
  const normalized = Object.fromEntries(fields.filter(key => key in app).map(key => [key, app[key]]));
  normalized.applicationId = app.applicationId || (app.id === 'CASE' ? undefined : app.id);
  normalized.id = app.applicationId || app.id || 'CASE';
  normalized.stage = normalizeStage(app.stage);
  normalized.makerDecision = String(app.makerDecision || '').toLowerCase() || null;
  normalized.finnOneStatus = ({
    in_progress: 'In Process',
    checker_review: 'Checker Stage',
    completed: 'Completed',
  })[String(app.finnOneStatus || '').toLowerCase()] || app.finnOneStatus;
  return normalized;
}

function normalizeStage(stage) {
  const value = String(stage || '').toUpperCase().replace(/[\s-]+/g, '_');
  return ({
    PENDING_MAKER: 'PENDING_MAKER',
    PENDING_CHECKER: 'PENDING_CHECKER',
    CLOSED: 'COMPLETED'
  })[value] || value;
}

function workflowStageKey(app) {
  const stage = app?.stage;
  if (stage === 'PENDING_ASSIGNMENT') return stage;
  if (stage === 'PENDING_MAKER') return 'PENDING_MAKER';
  if (stage === 'PENDING_CHECKER' || stage === 'FINNONE_CHECKER_STAGE') {
    return SCREEN_MODE === 'checker' ? 'PENDING_CHECKER' : 'PENDING_CHECKER';
  }
  if (stage === 'COMPLETED') return stage;
  return stage;
}

function caseDocuments() { return currentDocuments; }

function loadApplications() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(stored) && stored.length) return stored.map(normalizeMakerApplication);
  } catch (e) {}
  return JSON.parse(JSON.stringify(INITIAL_APPLICATIONS)).map(normalizeMakerApplication);
}

function saveApplications() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(APPLICATIONS));
}

function resetDemoState() {
  APPLICATIONS = JSON.parse(JSON.stringify(INITIAL_APPLICATIONS)).map(normalizeMakerApplication);
  saveApplications();
  closeDetailPanel();
  renderResults();
  toast('Demo workflow state reset.');
}

let APPLICATIONS = loadApplications();

// Document type config (validation rules from "Additional Clarity" sheet).
const DOC_TYPES = {
  'murabaha-request': { title: 'Murabaha Request Form', icon: 'fa-file-alt', previewFormat: 'pdf', fileName: 'murabaha-request-form.pdf' },
  'emirates-id': { title: 'Emirates ID', icon: 'fa-id-card', previewFormat: 'image', fileName: 'emirates-id-front.png' },
  'eid-validation': { title: 'Emirates ID Validation Report', icon: 'fa-shield-alt', previewFormat: 'pdf', fileName: 'eid-validation-report.pdf' },
  'passport': { title: 'Passport', icon: 'fa-passport', previewFormat: 'pdf', fileName: 'passport-scan.pdf' },
  'salary-certificate': { title: 'Salary Certificate / Income Proof', icon: 'fa-file-invoice', previewFormat: 'pdf', fileName: 'salary-certificate.pdf' },
  'key-fact': { title: 'Key Fact Statement', icon: 'fa-file-contract', previewFormat: 'pdf', fileName: 'key-fact-statement.pdf' },
  'affordability': { title: 'Affordability Assessment', icon: 'fa-calculator', previewFormat: 'pdf', fileName: 'affordability-assessment.pdf' },
  'sukuk-certificate': { title: 'Sukuk Certificate (FinOne)', icon: 'fa-certificate', previewFormat: 'pdf', fileName: 'sukuk-certificate-finone.pdf' },
  'murabaha-contract': { title: 'Murabaha Contract', icon: 'fa-file-signature', previewFormat: 'pdf', fileName: 'murabaha-contract.pdf' },
  'offer-letter': { title: 'Personal Finance Offer Letter', icon: 'fa-envelope-open-text', previewFormat: 'pdf', fileName: 'pf-offer-letter.pdf' },
  'security-cheque': { title: 'Security Cheque', icon: 'fa-money-check', previewFormat: 'image', fileName: 'security-cheque.jpg' },
  'installment-calc': { title: 'Installment Cheque Calculation', icon: 'fa-table', previewFormat: 'pdf', fileName: 'installment-cheque-calc.xlsx' },
  'processing-fee': { title: 'Processing Fee Form', icon: 'fa-file-invoice-dollar', previewFormat: 'pdf', fileName: 'processing-fee-form.pdf' },
  'bank-statement': { title: 'Bank Statement', icon: 'fa-university', previewFormat: 'pdf', fileName: 'bank-statement.pdf' }
};

// Per-doc validation rules (from "Additional Clarity" sheet)
const DOC_VALIDATIONS = {
  'murabaha-request': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '96%' },
    { label: 'Requested amount populated', status: 'pass', match: '100', value: 'AED 250,000' },
    { label: 'Customer signature present', status: 'pass' },
    { label: 'Application exists in FinOne', status: 'pass' }
  ],
  'emirates-id': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '98%' },
    { label: 'Not expired', status: 'pass', value: 'Expires 14/05/2030' },
    { label: '“True Copy” stamp present', status: 'fail', match: '0' }
  ],
  'eid-validation': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '97%' },
    { label: 'Belongs to same Emirates ID number', status: 'pass', match: '100' },
    { label: 'ID number consistency with Emirates ID copy', status: 'pass', match: '100' }
  ],
  'passport': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '95%' },
    { label: 'Passport not expired', status: 'pass', value: 'Expires 22/08/2029' },
    { label: '“True Copy” stamp present', status: 'pass' }
  ],
  'salary-certificate': [
    { label: 'Document available (if required)', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '93%' },
    { label: 'Salary / income extracted', status: 'pass', value: 'AED 32,500 / month' }
  ],
  'key-fact': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '94%' },
    { label: 'Customer signature present', status: 'pass' }
  ],
  'affordability': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '95%' },
    { label: 'Customer signature present', status: 'pass' }
  ],
  'sukuk-certificate': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '96%' },
    { label: 'Financed amount = FinOne approved amount', status: 'fail', match: '0', value: 'AED 248,000 vs AED 250,000' }
  ],
  'murabaha-contract': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '95%' },
    { label: 'Financed amount = FinOne approved', status: 'pass', match: '100', value: 'AED 250,000' },
    { label: 'Profit amount = FinOne profit', status: 'pass', match: '100', value: 'AED 37,200' },
    { label: 'Print date = Customer signed date', status: 'pass' }
  ],
  'offer-letter': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '92%' },
    { label: 'Customer signature present', status: 'pass' }
  ],
  'security-cheque': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '88%' },
    { label: 'Signature present on cheque', status: 'warn' },
    { label: 'Cheque amount matches Installment Calc', status: 'pass', match: '100', value: 'AED 12,400' },
    { label: 'Cheque date matches Installment Calc', status: 'pass', match: '100' }
  ],
  'installment-calc': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '95%' },
    { label: 'Customer account number valid', status: 'pass', match: '100', value: '011-23456789-001' },
    { label: 'Installment dates match FinOne schedule', status: 'pass', match: '100' },
    { label: 'Installment amounts match Security Cheques', status: 'pass', match: '100' },
    { label: 'Account number consistent across documents', status: 'pass', match: '100' }
  ],
  'processing-fee': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '94%' },
    { label: 'Customer signature present', status: 'pass' },
    { label: 'Processing fee amount extracted', status: 'warn', match: '0', value: 'AED 1,250 — expected AED 1,250 + AECB' },
    { label: 'Account number matches FinOne', status: 'pass', match: '100' }
  ],
  'bank-statement': [
    { label: 'Document available', status: 'pass' },
    { label: 'Customer Full Name matches', status: 'pass', match: 'fuzzy', score: '92%' },
    { label: 'Bank seal / stamp present', status: 'warn' }
  ]
};

// Extracted fields per document (subset, with Emirates ID fully populated)
const DOC_FIELDS = {
  'emirates-id': [
    { field: 'ID Number', value: '784-1990-1234567-1' },
    { field: 'Name (English)', value: 'Ahmed Mohammed Al Mansoori' },
    { field: 'Name (Arabic)', value: 'أحمد محمد المنصوري' },
    { field: 'Nationality', value: 'United Arab Emirates' },
    { field: 'Date of Birth', value: '15/03/1990' },
    { field: 'Expiry Date', value: '14/05/2030' }
  ],
  'passport': [
    { field: 'Passport Number', value: 'AB1234567' },
    { field: 'Full Name', value: 'Ahmed Mohammed Al Mansoori' },
    { field: 'Date of Birth', value: '15/03/1990' },
    { field: 'Expiry Date', value: '22/08/2029' }
  ],
  'murabaha-request': [
    { field: 'Customer Name', value: 'Ahmed Mohammed Al Mansoori' },
    { field: 'Requested Amount', value: 'AED 250,000' },
    { field: 'Tenure', value: '48 months' },
    { field: 'Signature Date', value: '12 May 2026' }
  ],
  'sukuk-certificate': [
    { field: 'Customer Name', value: 'Ahmed Mohammed Al Mansoori' },
    { field: 'Financed Amount', value: 'AED 248,000' },
    { field: 'FinOne Approved Amount', value: 'AED 250,000' },
    { field: 'NBC Reference', value: 'NBC-2026-44781' }
  ]
};

// Per-document state is derived from each application's own flag count.
// This prevents a clean application from showing flagged document details merely
// because another mock application uses the same document type.
function getConfiguredFlaggedDocKeys(app) {
  if (!app) return [];
  return [];
}

function getEffectiveValidations(app, docKey) {
  const baseRules = (DOC_VALIDATIONS[docKey] || []).map(rule => ({ ...rule }));
  const isFlaggedForThisApplication = getConfiguredFlaggedDocKeys(app).includes(docKey);

  if (isFlaggedForThisApplication) {
    const hasIssue = baseRules.some(rule => rule.status === 'fail' || rule.status === 'warn');
    return hasIssue ? baseRules : baseRules.concat([{ label: 'Manual document review required', status: 'warn' }]);
  }

  return baseRules.map(rule => {
    if (rule.status !== 'fail' && rule.status !== 'warn') return rule;
    const normalised = { ...rule, status: 'pass' };
    if (normalised.match === '0') normalised.match = '100';
    if (normalised.value && /\bvs\b|expected/i.test(normalised.value)) delete normalised.value;
    return normalised;
  });
}

function getDocState(appId, docKey) {
  const record = currentDocuments.find(documentRecord =>
    documentRecord.applicationId === appId && documentKey(documentRecord) === docKey
  );
  const confidenceValue = Number(record?.classificationConfidence);
  const confidence = Number.isFinite(confidenceValue)
    ? `${Math.round(confidenceValue <= 1 ? confidenceValue * 100 : confidenceValue)}%`
    : '—';
  const outcome = String(record?.aiOutcome || '').toUpperCase();
  const flagged = outcome === 'FLAGGED'
    || Boolean(record?.classifierReviewRequired)
    || record?.guardrailOutcome === 'BLOCKED';
  return {
    status: flagged ? 'flagged' : 'passed',
    confidence
  };
}

// ============================================================
// SEARCH & LIST — defaults to showing all applications.
// Search / status pills only narrow the list down.
// ============================================================
let currentStageFilter = 'all';

function getFilteredApps() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const stage = currentStageFilter;


  return APPLICATIONS.filter(app => {
    if (SCREEN_MODE === 'maker' && workflowStageKey(app) !== 'PENDING_MAKER') return false;
    if (SCREEN_MODE === 'checker' && workflowStageKey(app) !== 'PENDING_CHECKER') return false;
    if (q) {
      const hay = (app.applicationId + ' ' + app.customerName + ' ' + app.emiratesId + ' ' + app.submittedByName + ' ' + branchDisplayName(app) + ' ' + (app.branchId || '') + ' ' + finnOneStatusLabel(app) + ' ' + (app.assignedMakerName || '') + ' ' + (app.assignedCheckerName || '')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (stage !== 'all' && workflowStageKey(app) !== stage) return false;
    return true;
  });
}

function workflowStatusLabel(status) {
  const labels = { pendingassignment:'Pending Assignment', pendingmaker:'Pending at Maker', pendingchecker:'Pending at Checker', withfinnone:'With FinnOne – Checker Stage', completed:'Completed' };
  return labels[status] || status;
}

function completionOutcomeLabel(app) {
  if (!app || !['PENDING_CHECKER', 'COMPLETED'].includes(workflowStageKey(app))) return '—';
  if (!app.outcome) return '—';
  return app.outcome === 'rejected' ? 'Rejected' : 'Accepted';
}

function formatDateTime(value) {
  if (!value) return '—';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true
  });
}

function completionDateTimeLabel(app) {
  return app && workflowStageKey(app) === 'COMPLETED' ? formatDateTime(app.completedAt) : '—';
}

function rejectionReasonLabel(app) {
  const reason = app?.makerComment || (app?.rejectionReasonCodes || []).join(', ');
  return app && ['PENDING_CHECKER', 'COMPLETED'].includes(workflowStageKey(app)) && app.outcome === 'rejected' && reason
    ? reason
    : '—';
}


function branchDisplayName(app) {
  return (app && (app.branchName || app.branchId)) || '—';
}

function finnOneStatusLabel(app) {
  if (!app) return '—';
  const stage = workflowStageKey(app);
  if (stage === 'PENDING_ASSIGNMENT' || stage === 'PENDING_MAKER') return app.finnOneStatus || 'In Process';
  if (stage === 'PENDING_CHECKER' || stage === 'withfinnone') return app.finnOneStatus || 'Checker Stage';
  if (stage === 'completed') return app.finnOneStatus || 'Completed';
  return app.finnOneStatus || '—';
}

function aiProcessingCountLabel(app) {
  if (app && app.latestRunId) return app.latestRunId;
  return app && app.aiRunCount != null ? Number(app.aiRunCount) : '—';
}

function rejectionDateTimeLabel(app) {
  return app && app.outcome === 'rejected' ? formatDateTime(app.makerDecidedAt || app.completedAt) : '—';
}

function makerCommentLabel(app) {
  if (!app) return '—';
  return app.makerComment || (app.rejectionReasonCodes || []).join(', ') || '—';
}

function checkerCommentLabel(app) {
  if (!app) return '—';
  return app.checkerComment || '—';
}

function flaggedBadgeHtml(app) {
  const count = Number(app.flaggedDocumentCount || 0);
  if (count > 0) {
    const label = count === 1 ? 'flagged document' : 'flagged documents';
    return `<span title="${count} ${label}" class="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap">Yes</span>`;
  }
  return '<span class="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap">No</span>';
}

function statusBadgeHtml(status) {
  const map = {
    pendingassignment: 'bg-purple-100 text-purple-700',
    pendingmaker: 'bg-orange-100 text-orange-700',
    pendingchecker: 'bg-blue-100 text-blue-700',
    withfinnone: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700'
  };
  return '<span class="' + (map[status] || 'bg-gray-100 text-gray-700') + ' px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap">' + workflowStatusLabel(status) + '</span>';
}

function renderResults() {
  updateStatusCounts();
  // Always show the list. Empty state is only used to convey "no matches".
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('resultsList').classList.remove('hidden');

  const apps = getFilteredApps();
  document.getElementById('resultsCount').textContent = apps.length;
  const body = document.getElementById('resultsBody');
  if (apps.length === 0) {
    body.innerHTML = '<tr><td colspan="10" class="text-center py-12 text-gray-500 text-[13px]">No applications match your filters.</td></tr>';
    return;
  }
  body.innerHTML = apps.map(app => `
    <tr class="border-b border-gray-50 table-row-hover cursor-pointer" onclick="openDetailPanel('${app.id}')">
      <td class="py-3 px-5 text-blue-600 font-medium">${app.id}</td>
      <td class="py-3 text-gray-800">${app.customerName}</td>
      <td class="py-3 text-gray-600">${app.emiratesId || '—'}</td>
      <td class="py-3 text-gray-600 font-medium">${app.branchId || branchDisplayName(app)}</td>
      <td class="py-3 text-gray-500 whitespace-nowrap">${formatDateTime(app.firstReceivedAt || app.lastEventAt)}</td>
      <td class="py-3 text-gray-700 whitespace-nowrap">${finnOneStatusLabel(app)}</td>
      <td class="py-3">${statusBadgeHtml(workflowStageKey(app))}</td>
      <td class="py-3">${flaggedBadgeHtml(app)}</td>
      <td class="py-3 text-gray-700 font-semibold">${aiProcessingCountLabel(app) || '—'}</td>
      <td class="py-3 px-5 text-blue-600"><i class="fas fa-chevron-right text-[10px]"></i></td>
    </tr>
  `).join('');
}

function updateStatusCounts() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const baseFiltered = APPLICATIONS.filter(app => {
    if (SCREEN_MODE === 'maker' && workflowStageKey(app) !== 'PENDING_MAKER') return false;
    if (SCREEN_MODE === 'checker' && workflowStageKey(app) !== 'PENDING_CHECKER') return false;
    if (q) {
      const hay = (app.applicationId + ' ' + app.customerName + ' ' + app.emiratesId + ' ' + app.submittedByName + ' ' + branchDisplayName(app) + ' ' + (app.branchId || '') + ' ' + finnOneStatusLabel(app) + ' ' + (app.assignedMakerName || '') + ' ' + (app.assignedCheckerName || '')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  document.querySelectorAll('.status-pill').forEach(pill => {
    const s = pill.dataset.stage;
    const count = s === 'all' ? baseFiltered.length : baseFiltered.filter(a => workflowStageKey(a) === s).length;
    const countEl = pill.querySelector('.count');
    if (countEl) countEl.textContent = count;
  });
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  currentStageFilter = 'all';
  document.querySelectorAll('.status-pill').forEach(p => p.classList.toggle('active', p.dataset.stage === 'all'));
  renderResults();
}

document.getElementById('searchInput').addEventListener('input', renderResults);
document.querySelectorAll('.status-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.status-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentStageFilter = pill.dataset.stage;
    renderResults();
  });
});

// ============================================================
// DETAIL PANEL
// ============================================================
let currentApp = null;
let currentDocuments = [];
let currentDocumentsRequestId = 0;
let currentDocKey = null;
let currentPreviewUrl = null;
let currentPreviewFilename = null;
let previewRequestId = 0;

function openDetailPanel(appId) {
  const app = APPLICATIONS.find(a => a.id === appId);
  if (!app) return;
  currentApp = app;
  currentDocuments = [];
  const documentsRequestId = ++currentDocumentsRequestId;
  document.getElementById('detailAppId').textContent = app.id;
  document.getElementById('detailCustomer').textContent = app.customerName;
  document.getElementById('detailEid').textContent = app.emiratesId;
  document.getElementById('detailSubmittedBy').textContent = app.submittedByName || '—';
  document.getElementById('detailBranchId').textContent = app.branchId || branchDisplayName(app);
  document.getElementById('detailFinnOneStatus').textContent = finnOneStatusLabel(app);
  document.getElementById('detailAiProcessingCount').textContent = aiProcessingCountLabel(app);
  document.getElementById('detailSubmitted').textContent = formatDateTime(app.firstReceivedAt || app.lastEventAt || app.applicationCreatedAt || app.aiCompletedAt);
  document.getElementById('detailFlagged').innerHTML = flaggedBadgeHtml(app);
  document.getElementById('detailOutcomeRow').style.display = ['PENDING_CHECKER', 'withfinnone', 'completed'].includes(workflowStageKey(app)) ? 'flex' : 'none';
  document.getElementById('detailOutcome').textContent = completionOutcomeLabel(app);
  document.getElementById('detailCompletedAtRow').style.display = workflowStageKey(app) === 'completed' ? 'flex' : 'none';
  document.getElementById('detailCompletedAt').textContent = completionDateTimeLabel(app);
  document.getElementById('detailRejectionAtRow').style.display = ['PENDING_CHECKER', 'withfinnone', 'completed'].includes(workflowStageKey(app)) && app.outcome === 'rejected' ? 'flex' : 'none';
  document.getElementById('detailRejectionAt').textContent = rejectionDateTimeLabel(app);
  document.getElementById('detailRejectionReasonRow').style.display = ['PENDING_CHECKER', 'withfinnone', 'completed'].includes(workflowStageKey(app)) && app.outcome === 'rejected' ? 'flex' : 'none';
  document.getElementById('detailRejectionReason').textContent = makerCommentLabel(app);
  document.getElementById('detailCheckerCommentsRow').style.display = 'none';
  document.getElementById('detailCheckerComments').textContent = checkerCommentLabel(app);
  document.getElementById('detailStatusBadge').innerHTML = statusBadgeHtml(workflowStageKey(app));
  renderDocList();
  renderDecisionCard();
  document.getElementById('detailPanel').classList.add('open');
  document.getElementById('mainContent').classList.add('panel-open');
  if (apiClient) {
    const id = app.applicationId || app.id;
    apiClient.get(`/api/v1/applications/${encodeURIComponent(id)}/documents`)
      .then(result => {
        if (documentsRequestId !== currentDocumentsRequestId || currentApp?.id !== app.id) return;
        if (!Array.isArray(result?.items)) {
          throw new Error('The application documents API returned an unexpected response.');
        }
        currentDocuments = result.items;
        renderDocList();
      })
      .catch(error => {
        if (documentsRequestId === currentDocumentsRequestId && currentApp?.id === app.id) {
          toast(`Could not load application documents: ${error.message}`, true);
        }
      });
  }
}

function closeDetailPanel() {
  currentDocumentsRequestId++;
  currentDocuments = [];
  document.getElementById('detailPanel').classList.remove('open');
  document.getElementById('mainContent').classList.remove('panel-open');
  currentApp = null;
}

function statusLabel(s) {
  return s === 'passed' ? 'Passed' :
         s === 'flagged' ? 'Discrepancy' :
         s === 'approved' ? 'Approved' :
         s === 'rejected' ? 'Rejected' : 'Failed';
}

function renderDecisionCard() {
  const el = document.getElementById('workflowActionCard');
  if (!el || !currentApp) return;

  if (SCREEN_MODE === 'checker' && workflowStageKey(currentApp) === 'PENDING_CHECKER') {
    if (!currentUser || !['RFOChecker'].includes(currentUser.role)) {
      el.innerHTML = `
        <div class="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h3 class="text-gray-900 font-semibold text-[13px] mb-2">Workflow Status</h3>
          <p class="text-[11px] text-gray-600">You can review this application, but your role cannot update its FinnOne status.</p>
        </div>`;
      return;
    }

    const options = ['In Process', 'RFF Creation', 'Checker Stage', 'Approved', 'Rejected', 'Completed']
      .map(status => `<option value="${status}" ${status === finnOneStatusLabel(currentApp) ? 'selected' : ''}>${status}</option>`)
      .join('');
    el.innerHTML = `
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-200">
        <h3 class="text-gray-900 font-semibold text-[13px] mb-3 flex items-center gap-2">
          <i class="fas fa-user-check text-blue-600 text-[12px]"></i>
          Checker Review
        </h3>
        <p class="text-[11px] text-gray-600 mb-3">Update the application's FinnOne status after Checker review.</p>
        <div class="flex gap-2">
          <select id="checkerFinnOneStatus" class="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-[12px] text-gray-700 bg-white">
            ${options}
          </select>
          <button onclick="window.updateCheckerStatus(document.getElementById('checkerFinnOneStatus').value)" class="rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 text-[12px] font-medium">
            Update Status
          </button>
        </div>
      </div>`;
    return;
  }

  if (SCREEN_MODE === 'maker' && workflowStageKey(currentApp) === 'PENDING_MAKER') {
    if (!currentUser || !['RFOMaker', 'RFOLead'].includes(currentUser.role)) {
      el.innerHTML = `
        <div class="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h3 class="text-gray-900 font-semibold text-[13px] mb-2">Workflow Status</h3>
          <p class="text-[11px] text-gray-600">You can review this application, but your role cannot submit a Maker decision.</p>
        </div>`;
      return;
    }

    el.innerHTML = `
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-200">
        <h3 class="text-gray-900 font-semibold text-[13px] mb-3 flex items-center gap-2">
          <i class="fas fa-user-check text-blue-600 text-[12px]"></i>
          Maker-Level Decision
        </h3>
        <p class="text-[11px] text-gray-600 mb-3">Review the application-level details and supporting documents. The Maker decision is recorded in the AI platform, then the application moves to FinnOne for Checker-stage processing.</p>
        <div class="flex gap-2">
          <button onclick="showOverallApproveModal()" class="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2.5 rounded-lg text-[12px] font-medium transition">
            <i class="fas fa-arrow-right text-[11px]"></i>
            Approve &amp; Move to FinnOne
          </button>
          <button onclick="showOverallRejectModal()" class="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2.5 rounded-lg text-[12px] font-medium transition">
            <i class="fas fa-times text-[11px]"></i>
            Reject &amp; Move to FinnOne
          </button>
        </div>
      </div>`;
    return;
  }

  el.innerHTML = `
    <div class="bg-blue-50 rounded-xl p-4 border border-blue-100">
      <h3 class="text-gray-900 font-semibold text-[13px] mb-2 flex items-center gap-2"><i class="fas fa-route text-blue-600 text-[12px]"></i>Workflow Status</h3>
      <p class="text-[11px] text-gray-600">Current status: <strong>${workflowStatusLabel(workflowStageKey(currentApp))}</strong>. This screen is read-only ${SCREEN_MODE === 'checker' ? 'after Checker review is complete' : 'once the Maker decision has been submitted'}.</p>
    </div>`;
}

async function updateCheckerStatus(status) {
  if (!currentApp || SCREEN_MODE !== 'checker' || workflowStageKey(currentApp) !== 'PENDING_CHECKER') return;
  const applicationId = currentApp.id;
  try {
    const updated = normalizeMakerApplication(await apiClient.patch(
      `/api/v1/applications/${encodeURIComponent(applicationId)}/finnone-status`,
      { status }
    ));
    APPLICATIONS = APPLICATIONS.map(app => app.id === applicationId ? updated : app);
    if (workflowStageKey(updated) === 'completed') closeDetailPanel();
    else currentApp = updated;
    renderResults();
    if (workflowStageKey(updated) !== 'completed') openDetailPanel(applicationId);
    toast(status === 'Completed' ? 'Application marked Completed.' : 'FinnOne status updated.');
  } catch (error) {
    toast(`Could not update FinnOne status: ${error.message}`, true);
  }
}

// Card markup for a single document. Variant determines border colour.
function documentKey(documentRecord) {
  if (typeof documentRecord === 'string') return documentRecord;
  if (documentRecord?.documentType) {
    return documentRecord.documentType.toLowerCase().replace(/_/g, '-');
  }
  return documentRecord?.key
    || documentRecord?.type
    || documentRecord?.documentId
    || documentRecord?.id
    || 'document';
}

function docCardHtml(documentRecord, state, isFlagged, documentIndex) {
  const key = documentKey(documentRecord);
  const meta = DOC_TYPES[key] || {
    title: documentRecord?.documentType?.replace(/_/g, ' ') || documentRecord?.fileName || key,
    icon: 'fa-file',
  };
  const borderCls = isFlagged ? 'border-red-200 bg-white hover:border-red-400' : 'border-gray-200 bg-white hover:border-blue-300';
  const iconBg = isFlagged ? 'bg-red-50' : 'bg-blue-50';
  const iconColor = isFlagged ? 'text-red-600' : 'text-blue-600';
  return `
    <div class="${borderCls} border rounded-lg p-3 cursor-pointer transition" onclick="openDocModalAt(${documentIndex})">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <div class="w-8 h-8 ${iconBg} rounded-md flex items-center justify-center flex-shrink-0">
            <i class="fas ${meta.icon} ${iconColor} text-[12px]"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[12px] font-medium text-gray-900 truncate">${meta.title}</div>
            <div class="text-[10px] text-gray-500">Confidence ${state.confidence}</div>
          </div>
        </div>
        <span class="doc-status-badge ${state.status}">${statusLabel(state.status)}</span>
        <i class="fas fa-chevron-right text-gray-400 text-[10px]"></i>
      </div>
    </div>
  `;
}

function renderDocList() {
  if (!currentApp) return;
  const docs = caseDocuments();

  // Split flagged (or failed) docs from the rest so the reviewer sees them first.
  const flagged = [];
  const others = [];
  docs.forEach((documentRecord, index) => {
    const key = documentKey(documentRecord);
    const state = getDocState(currentApp.id, key);
    const item = { documentRecord, index, key, state };
    if (state.status === 'flagged' || state.status === 'failed') flagged.push(item);
    else others.push(item);
  });

  const flaggedSection = document.getElementById('flaggedDocsSection');
  if (docs.length === 0) {
    flaggedSection.style.display = 'none';
    document.getElementById('docCount').textContent = '(0 documents)';
    document.getElementById('docList').innerHTML = '<div class="text-[11px] text-gray-500 italic p-3 bg-gray-50 rounded-lg">Document details are not available for this application.</div>';
    return;
  }
  if (flagged.length > 0) {
    flaggedSection.style.display = 'block';
    document.getElementById('flaggedDocsCount').textContent = flagged.length;
    document.getElementById('flaggedDocsList').innerHTML = flagged.map(d => docCardHtml(d.documentRecord, d.state, true, d.index)).join('');
  } else {
    flaggedSection.style.display = 'none';
  }

  document.getElementById('docCount').textContent = '(' + others.length + ' of ' + docs.length + ')';
  const list = document.getElementById('docList');
  list.innerHTML = others.length > 0
    ? others.map(d => docCardHtml(d.documentRecord, d.state, false, d.index)).join('')
    : '<div class="text-[11px] text-gray-400 italic p-3 bg-gray-50 rounded-lg">All documents have discrepancies. Resolve the items above to proceed.</div>';
}

// ============================================================
// DOC MODAL
// ============================================================
function openDocModalAt(documentIndex) {
  if (!currentApp) return;
  const documentRecord = caseDocuments()[documentIndex];
  if (documentRecord === undefined) return;
  openDocModal(documentKey(documentRecord), typeof documentRecord === 'object' ? documentRecord : null);
}

function openDocModal(docKey, documentRecord = null) {
  if (!currentApp) return;
  currentDocKey = docKey;
  const meta = DOC_TYPES[docKey] || { title: docKey, icon: 'fa-file' };
  const state = getDocState(currentApp.id, docKey);

  document.getElementById('modalDocTitle').textContent = meta.title;
  document.getElementById('modalDocIcon').innerHTML = '<i class="fas ' + meta.icon + ' text-blue-600"></i>';
  document.getElementById('modalAppRef').textContent = currentApp.id;

  const statusEl = document.getElementById('modalDocStatus');
  statusEl.className = 'doc-status-badge ' + state.status;
  statusEl.textContent = state.status.charAt(0).toUpperCase() + state.status.slice(1);

  // Validation checklist
  const checks = getEffectiveValidations(currentApp, docKey);
  document.getElementById('validationChecks').innerHTML = checks.map(c => {
    const icon = c.status === 'pass' ? '<i class="fas fa-check-circle text-green-600"></i>' :
                 c.status === 'fail' ? '<i class="fas fa-times-circle text-red-600"></i>' :
                 '<i class="fas fa-exclamation-circle text-amber-500"></i>';
    let badge = '';
    if (c.match === '100') badge = '<span class="match-chip match-100">100% match</span>';
    else if (c.match === '0') badge = '<span class="match-chip match-0">0% match</span>';
    else if (c.match === 'fuzzy') badge = '<span class="match-chip match-fuzzy">Fuzzy ' + (c.score || '') + '</span>';
    const value = c.value ? '<div class="text-[10px] text-gray-500 mt-0.5">' + c.value + '</div>' : '';
    return `
      <div class="validation-row ${c.status}">
        <div class="flex items-start gap-2 flex-1 min-w-0">
          <div class="pt-0.5">${icon}</div>
          <div class="min-w-0 flex-1">
            <div class="text-gray-800 text-[12px]">${c.label}</div>
            ${value}
          </div>
        </div>
        ${badge}
      </div>
    `;
  }).join('') || '<div class="text-[11px] text-gray-500 italic">No validation rules configured for this document.</div>';

  // Extracted fields
  const fields = DOC_FIELDS[docKey];
  const fieldsEl = document.getElementById('extractedFields');
  if (fields && fields.length) {
    fieldsEl.innerHTML = '<table class="w-full text-[11px]">' +
      fields.map(f => `
        <tr class="border-b border-gray-100 last:border-0">
          <td class="px-3 py-2 text-gray-500 w-2/5">${f.field}</td>
          <td class="px-3 py-2 text-gray-900 font-medium">${f.value}</td>
        </tr>
      `).join('') + '</table>';
  } else {
    fieldsEl.innerHTML = '<div class="p-4 text-[11px] text-gray-500 italic">Extracted field detail available in the full implementation.</div>';
  }

  // Audit
  document.getElementById('auditDetails').innerHTML = `
    <div>Extraction model: Azure Document Intelligence v3.1</div>
    <div>Validation engine: ADIB Citadel v2.4</div>
    <div>Extracted at: ${formatDateTime(currentApp.aiCompletedAt || currentApp.lastEventAt || currentApp.applicationCreatedAt || currentApp.firstReceivedAt)}</div>
  `;

  // Document preview (PDF / image with toolbar & fullscreen)
  document.getElementById('docModal').classList.add('open');
  renderViewer(docKey, documentRecord);
}

function closeDocModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('docModal').classList.remove('open');
  clearDocumentPreview();
}

// ============================================================
// AI-suggested rejection comment
// Builds a recommendation by reading the failing validation rules on every
// flagged document in the current application. The reviewer can edit before
// submitting.
// ============================================================
function aiRejectionDraft(app) {
  if (!app) return '';
  const findings = [];
  (app.failedRuleCodes || []).forEach(ruleCode => {
    findings.push({ doc: 'Automated review', issue: ruleCode });
  });
  caseDocuments().forEach(docKey => {
    const state = getDocState(app.id, docKey);
    if (state.status !== 'flagged' && state.status !== 'failed') return;
    const meta = DOC_TYPES[docKey] || { title: docKey };
    getEffectiveValidations(app, docKey)
      .filter(r => r.status === 'fail' || r.status === 'warn')
      .forEach(rule => findings.push({
        doc: meta.title,
        issue: rule.label.replace(/[“”]/g, '"'),
        detail: rule.value || null
      }));
  });

  const header = 'AI suggestion — review and edit before submitting.\n\n';
  if (findings.length === 0) {
    return header +
      `Application ${app.id} for ${app.customerName} did not surface automated discrepancies. ` +
      `Recommend manual review notes before rejection.`;
  }

  const bullets = findings.map(f =>
    `• ${f.doc} — ${f.issue}${f.detail ? ' (' + f.detail + ')' : ''}`
  ).join('\n');

  const intro = `Application ${app.id} for ${app.customerName} carries ${findings.length} unresolved ` +
                `discrepanc${findings.length === 1 ? 'y' : 'ies'} detected during automated validation:\n\n`;
  const close = `\n\nThese issues cannot be reconciled with existing FinOne records. ` +
                `Recommend rejection until the customer resubmits corrected documents.`;
  return header + intro + bullets + close;
}

// ============================================================
// WORKFLOW DECISIONS
// ============================================================
function showOverallApproveModal() {
  if (!currentApp || SCREEN_MODE !== 'maker' || workflowStageKey(currentApp) !== 'PENDING_MAKER') return;
  document.getElementById('overallApproveSubtitle').textContent = currentApp.applicationId;
  document.getElementById('overallApproveComments').value = '';
  document.getElementById('overallApproveModal').classList.add('open');
}
function closeOverallApproveModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('overallApproveModal').classList.remove('open');
}
async function confirmOverallApprove() {
  if (!currentApp || SCREEN_MODE !== 'maker' || workflowStageKey(currentApp) !== 'PENDING_MAKER') return;
  const applicationId = currentApp.id;
  const comments = document.getElementById('overallApproveComments').value.trim();
  try {
    const updated = normalizeMakerApplication(await apiClient.post(
      `/api/v1/applications/${encodeURIComponent(applicationId)}/maker-decision`,
      { decision: 'approved', comments }
    ));
    APPLICATIONS = APPLICATIONS.map(app => app.id === applicationId ? updated : app);
    currentApp = updated;
    closeOverallApproveModal(); closeDetailPanel(); renderResults();
    toast('Application approved by Maker and moved to FinnOne for Checker-stage processing.');
  } catch (error) {
    toast(`Could not approve application: ${error.message}`, true);
  }
}

function showOverallRejectModal() {
  if (!currentApp || SCREEN_MODE !== 'maker' || workflowStageKey(currentApp) !== 'PENDING_MAKER') return;
  document.getElementById('overallRejectSubtitle').textContent = currentApp.id + ' · ' + currentApp.customerName;
  document.getElementById('overallRejectComments').value = aiRejectionDraft(currentApp);
  document.getElementById('overallRejectModal').classList.add('open');
}
function closeOverallRejectModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('overallRejectModal').classList.remove('open');
}
async function confirmOverallReject() {
  const comments = document.getElementById('overallRejectComments').value.trim();
  if (!comments) { toast('Comments required for rejection', true); return; }
  if (!currentApp || SCREEN_MODE !== 'maker' || workflowStageKey(currentApp) !== 'PENDING_MAKER') return;
  const applicationId = currentApp.id;
  try {
    const updated = normalizeMakerApplication(await apiClient.post(
      `/api/v1/applications/${encodeURIComponent(applicationId)}/maker-decision`,
      { decision: 'rejected', comments }
    ));
    APPLICATIONS = APPLICATIONS.map(app => app.id === applicationId ? updated : app);
    currentApp = updated;
    closeOverallRejectModal(); closeDetailPanel(); renderResults();
    toast('Application rejected by Maker and moved to FinnOne for Checker-stage processing.');
  } catch (error) {
    toast(`Could not reject application: ${error.message}`, true);
  }
}


// ============================================================
// DOCUMENT VIEWER (PDF / image with toolbar + fullscreen)
// ============================================================
let viewerZoomLevel = 1;

function clearDocumentPreview() {
  previewRequestId += 1;
  if (currentPreviewUrl) URL.revokeObjectURL(currentPreviewUrl);
  currentPreviewUrl = null;
  currentPreviewFilename = null;
  const iframe = document.getElementById('docPdfFrame');
  const img = document.getElementById('docImagePreview');
  if (iframe) iframe.removeAttribute('src');
  if (img) img.removeAttribute('src');
}

function showPreviewMessage(message, details = '') {
  const placeholder = document.getElementById('docPlaceholder');
  placeholder.style.display = 'block';
  document.getElementById('docPdfFrame').style.display = 'none';
  document.getElementById('docImagePreview').style.display = 'none';
  document.getElementById('previewMessage').textContent = message;
  document.getElementById('previewDetails').textContent = details;
}

async function renderViewer(docKey, documentRecord) {
  const meta = DOC_TYPES[docKey] || {};
  const iframe = document.getElementById('docPdfFrame');
  const img = document.getElementById('docImagePreview');
  const subtitle = document.getElementById('viewerSubtitle');
  const fileMeta = document.getElementById('placeholderFileMeta');

  clearDocumentPreview();
  viewerZoomLevel = 1;
  applyViewerZoom();

  const filename = documentRecord?.fileName || documentRecord?.originalFilename || meta.fileName || '';
  subtitle.textContent = filename || 'Document preview';
  fileMeta.textContent = filename ? 'File: ' + filename : '';
  const requestId = previewRequestId;
  showPreviewMessage('Loading document preview...');

  const documentId = documentRecord?.documentId || documentRecord?.id;
  if (!documentId) {
    showPreviewMessage('Preview unavailable', 'This document does not have a stored document ID.');
    return;
  }
  if (documentRecord?.hasPreview === false) {
    showPreviewMessage('Preview unavailable', 'No preview file is available for this document.');
    return;
  }

  try {
    if (!apiClient?.getBlob) {
      throw new Error('The authenticated document preview service is unavailable.');
    }
    const { blob, contentType } = await apiClient.getBlob(
      `/api/v1/applications/${encodeURIComponent(currentApp.applicationId || currentApp.id)}/documents/${encodeURIComponent(documentId)}/preview`,
    );
    if (requestId !== previewRequestId) return;

    const mimeType = String(contentType || blob.type).split(';')[0].trim().toLowerCase();
    if (mimeType !== 'application/pdf' && !mimeType.startsWith('image/')) {
      showPreviewMessage('Preview unavailable', 'This document format cannot be previewed.');
      return;
    }

    currentPreviewUrl = URL.createObjectURL(blob);
    currentPreviewFilename = filename || 'document';
    document.getElementById('docPlaceholder').style.display = 'none';
    if (mimeType === 'application/pdf') {
      img.style.display = 'none';
      iframe.style.display = 'block';
      iframe.src = currentPreviewUrl + '#view=FitH';
    } else {
      iframe.style.display = 'none';
      img.onload = () => {
        if (requestId === previewRequestId) img.style.display = 'block';
      };
      img.onerror = () => {
        if (requestId === previewRequestId) {
          img.style.display = 'none';
          showPreviewMessage('Preview unavailable', 'The document image could not be displayed.');
        }
      };
      img.src = currentPreviewUrl;
    }
  } catch (error) {
    if (requestId === previewRequestId) {
      showPreviewMessage('Preview unavailable', error.message || 'The document could not be loaded.');
    }
  }
}

function viewerZoom(delta) {
  viewerZoomLevel = Math.min(2.5, Math.max(0.5, viewerZoomLevel + delta));
  applyViewerZoom();
}
function viewerResetZoom() {
  viewerZoomLevel = 1;
  applyViewerZoom();
}
function applyViewerZoom() {
  const content = document.querySelector('#docViewer .viewer-content');
  if (!content) return;
  content.style.transform = viewerZoomLevel === 1 ? '' : `scale(${viewerZoomLevel})`;
  const label = document.getElementById('viewerZoomLabel');
  if (label) label.textContent = Math.round(viewerZoomLevel * 100) + '%';
}

function viewerToggleFullscreen() {
  const viewer = document.getElementById('docViewer');
  const isFull = document.fullscreenElement || document.webkitFullscreenElement;
  if (!isFull) {
    const req = viewer.requestFullscreen || viewer.webkitRequestFullscreen || viewer.msRequestFullscreen;
    if (req) {
      try { req.call(viewer); } catch (e) { toast('Fullscreen not supported in this browser', true); }
    } else {
      toast('Fullscreen not supported in this browser', true);
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) exit.call(document);
  }
}

function viewerDownload() {
  if (!currentPreviewUrl) {
    toast('The document is not ready to download.', true);
    return;
  }
  const anchor = document.createElement('a');
  anchor.href = currentPreviewUrl;
  anchor.download = currentPreviewFilename || 'document';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

// ============================================================
// TOAST
// ============================================================
let toastTimer = null;
function toast(msg, isError) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.toggle('bg-red-600', !!isError);
  el.classList.toggle('bg-gray-900', !isError);
  el.style.opacity = '1';
  el.style.pointerEvents = 'auto';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
  }, 2600);
}

// ============================================================
// EXPORT — current filtered list to PDF or Excel
// Export reflects whatever filters are active (search / status pill).
// ============================================================
function toggleExportMenu(e) {
  if (e) e.stopPropagation();
  document.getElementById('exportMenu').classList.toggle('hidden');
}
document.addEventListener('click', e => {
  if (!e.target.closest('#exportBtn') && !e.target.closest('#exportMenu')) {
    document.getElementById('exportMenu').classList.add('hidden');
  }
});

function fileStamp() { return new Date().toISOString().slice(0, 10); }

function exportContext() {
  const q = document.getElementById('searchInput').value.trim();
  const filters = [];
  if (q) filters.push(`Search: "${q}"`);
  if (currentStageFilter !== 'all') filters.push(`Stage: ${currentStageFilter}`);
  return filters.length ? filters.join(' · ') : 'All applications';
}

function exportResultsPDF() {
  document.getElementById('exportMenu').classList.add('hidden');
  const apps = getFilteredApps();
  if (apps.length === 0) { toast('No applications to export', true); return; }

  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  pdf.setFontSize(14);
  pdf.setTextColor(27, 62, 197);
  pdf.text('Sukkuk — Maker Stage', 14, 16);
  pdf.setFontSize(9);
  pdf.setTextColor(100);
  pdf.text(`${apps.length} application${apps.length === 1 ? '' : 's'} · ${exportContext()} · Exported ${new Date().toLocaleString()}`, 14, 22);

  autoTable(pdf, {
    startY: 28,
    head: [['Application ID', 'Customer', 'Emirates ID', 'Submitted By', 'Branch Name', 'First Received', 'Stage', 'Flagged Documents', 'Outcome', 'Completed On', 'Maker Comment']],
    body: apps.map(a => [a.applicationId, a.customerName, a.emiratesId, a.submittedByName, a.branchId, a.firstReceivedAt, workflowStatusLabel(workflowStageKey(a)), a.flaggedDocumentCount > 0 ? 'Yes' : 'No', completionOutcomeLabel(a), completionDateTimeLabel(a), makerCommentLabel(a)]),
    headStyles: { fillColor: [41, 82, 232], textColor: 255, fontSize: 9 },
    bodyStyles: { fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 255] },
    margin: { left: 14, right: 14 }
  });

  pdf.save(`sukkuk-applications-${fileStamp()}.pdf`);
  toast(`Exported ${apps.length} application${apps.length === 1 ? '' : 's'} as PDF`);
}

function exportResultsExcel() {
  document.getElementById('exportMenu').classList.add('hidden');
  const apps = getFilteredApps();
  if (apps.length === 0) { toast('No applications to export', true); return; }

  const rows = apps.map(a => ({
    'Application ID': a.applicationId,
    'Customer': a.customerName,
    'Emirates ID': a.emiratesId,
    'Sub-Product': a.subProduct,
    'Submitted By': a.submittedByName,
    'Branch Name': a.branchId,
    'First Received': a.firstReceivedAt,
    'Stage': workflowStatusLabel(workflowStageKey(a)),
    'Discrepancy': a.flaggedDocumentCount > 0 ? 'Yes' : 'No',
    'Discrepancy Count': a.flaggedDocumentCount,
    'Completion Outcome': completionOutcomeLabel(a),
    'Completion Date & Time': completionDateTimeLabel(a),
    'Maker Comment': makerCommentLabel(a),
    'Failed Rules': (a.failedRuleCodes || []).length
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  // Column widths for readability.
  ws['!cols'] = [
    { wch: 20 }, { wch: 32 }, { wch: 22 }, { wch: 20 },
    { wch: 12 }, { wch: 22 }, { wch: 20 }, { wch: 10 },
    { wch: 22 }, { wch: 18 }, { wch: 12 }
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Applications');
  XLSX.writeFile(wb, `sukkuk-applications-${fileStamp()}.xlsx`);
  toast(`Exported ${apps.length} application${apps.length === 1 ? '' : 's'} as Excel`);
}

// ============================================================
// INIT (open app from URL if deeplinked)
// ============================================================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    // If in fullscreen, let the browser exit; don't close the modal underneath.
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    closeDocModal();
    closeOverallApproveModal();
    closeOverallRejectModal();
    if (typeof closeExportPanel === 'function') closeExportPanel();
  }
});

(function init() {
  const params = new URLSearchParams(window.location.search);
  const appId = params.get('app');
  if (appId) {
    document.getElementById('searchInput').value = appId;
  }
  if (apiClient) {
    const body = document.getElementById('resultsBody');
    if (body) body.innerHTML = `<tr><td colspan="10" class="py-12 text-center text-gray-500">Loading ${SCREEN_MODE === 'checker' ? 'Checker' : 'Maker'} applications…</td></tr>`;
    apiClient.get(`/api/v1/${SCREEN_MODE}/queue?offset=0&limit=500`)
      .then(result => {
        const items = Array.isArray(result)
          ? result
          : Array.isArray(result?.items)
            ? result.items
            : result?.type === 'Case' || result?.applicationId
              ? [result]
              : null;
        if (!items) throw new Error('The Maker applications API returned an unexpected response.');
        APPLICATIONS = items.map(normalizeMakerApplication);
        renderResults();
        if (appId && APPLICATIONS.some(app => app.id === appId)) openDetailPanel(appId);
      })
      .catch(error => {
        if (body) {
          body.innerHTML = '<tr><td colspan="10" class="py-12 text-center text-red-600" data-load-error></td></tr>';
          body.querySelector('[data-load-error]').textContent = `Could not load ${SCREEN_MODE === 'checker' ? 'Checker' : 'Maker'} applications: ${error.message}`;
        }
        toast(`Could not load ${SCREEN_MODE === 'checker' ? 'Checker' : 'Maker'} applications: ${error.message}`, true);
      });
  } else {
    renderResults();
    if (appId && APPLICATIONS.find(a => a.id === appId)) {
      setTimeout(() => openDetailPanel(appId), 100);
    }
  }
})();

}
