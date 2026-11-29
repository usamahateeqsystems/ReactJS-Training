import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx'

export function mountApplicationTracker(api, user) {
  let apiClient = api;
  let currentUser = user;

  window["clone"] = clone;
  window["loadApplications"] = loadApplications;
  window["normalizeApp"] = normalizeApp;
  window["saveApplications"] = saveApplications;
  window["normaliseStatus"] = normaliseStatus;
  window["statusLabel"] = statusLabel;
  window["statusBadge"] = statusBadge;
  window["stageLabel"] = stageLabel;
  window["assignedToLabel"] = assignedToLabel;
  window["finnOneStatusLabel"] = finnOneStatusLabel;
  window["outcomeLabel"] = outcomeLabel;
  window["outcomeBadge"] = outcomeBadge;
  window["decisionDetails"] = decisionDetails;
  window["discrepancyBadge"] = discrepancyBadge;
  window["escapeHtml"] = escapeHtml;
  window["submittedDate"] = submittedDate;
  window["formatDateTime"] = formatDateTime;
  window["appHaystack"] = appHaystack;
  window["getTrackerApps"] = getTrackerApps;
  window["finnOneStatusControl"] = finnOneStatusControl;
  window["updateFinnOneStatus"] = updateFinnOneStatus;
  window["updateLeadAssignmentUI"] = updateLeadAssignmentUI;
  window["toggleAssignmentSelection"] = toggleAssignmentSelection;
  window["toggleSelectAllPending"] = toggleSelectAllPending;
  window["assignSelectedApplications"] = assignSelectedApplications;
  window["render"] = render;
  window["clearTrackerFilters"] = clearTrackerFilters;
  window["resetDemoState"] = resetDemoState;
  window["openReportPanel"] = openReportPanel;
  window["closeReportPanel"] = closeReportPanel;
  window["uniqueValues"] = uniqueValues;
  window["fillSelect"] = fillSelect;
  window["populateReportOptions"] = populateReportOptions;
  window["resetReportFilters"] = resetReportFilters;
  window["setAllFields"] = setAllFields;
  window["selectedStages"] = selectedStages;
  window["selectedFields"] = selectedFields;
  window["getReportApps"] = getReportApps;
  window["updateReportCount"] = updateReportCount;
  window["previewReportRows"] = previewReportRows;
  window["fieldLabel"] = fieldLabel;
  window["fieldValue"] = fieldValue;
  window["reportFilterSummary"] = reportFilterSummary;
  window["fileStamp"] = fileStamp;
  window["validateReport"] = validateReport;
  window["exportReportExcel"] = exportReportExcel;
  window["exportReportPDF"] = exportReportPDF;
  window["toast"] = toast;

  const STORAGE_KEY = 'adib-sukkuk-workflow-v11';
    const CASE_STATE_FIELDS = [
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
  let APPLICATIONS = loadApplications();
  if (apiClient) APPLICATIONS = [];
  let activeStage = 'all';
  let toastTimer = null;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function loadApplications() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(stored) && stored.length) {
        const byId = new Map(stored.map(a => [applicationId(a), normalizeApp(a)]));
        const merged = Array.from(byId.values());
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        return merged;
      }
    } catch (e) { }
    const seeded = clone(INITIAL_APPLICATIONS).map(normalizeApp);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  function normalizeApp(app) {

    const normalized = Object.fromEntries(
      CASE_STATE_FIELDS.filter(key => key in app).map(key => [key, app[key]])
    );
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
  function saveApplications() { localStorage.setItem(STORAGE_KEY, JSON.stringify(APPLICATIONS)); }
  function normaliseStatus(status) { return String(status || '').toLowerCase().replace(/[_\s-]/g, ''); }
  function normalizeStage(stage) {
    const value = String(stage || '').toUpperCase().replace(/[\s-]+/g, '_');
    return ({
      pendingassignment: 'PENDING_ASSIGNMENT',
      pendingmaker: 'PENDING_MAKER',
      pendingchecker: 'PENDING_CHECKER',
      finnonecheckerstage: 'PENDING_CHECKER',
      withfinnone: 'PENDING_CHECKER',
      completed: 'COMPLETED'
    })[value] || value;
  }
  function workflowStageKey(app) {
    return ({
      pendingassignment: 'PENDING_ASSIGNMENT',
      pendingmaker: 'PENDING_MAKER',
      pendingchecker: 'PENDING_CHECKER',
      withfinnone: 'PENDING_CHECKER',
      completed: 'COMPLETED'
    })[normaliseStatus(app.stage)] || normaliseStatus(app.stage);
  }
  function applicationId(app) { return app.applicationId || app.id; }
  function statusLabel(s) { return ({ pendingassignment: 'Pending Assignment', pendingmaker: 'Pending at Maker', pendingchecker: 'Pending at Checker', withfinnone: 'With FinnOne – Checker Stage', completed: 'Completed' })[normaliseStatus(s)] || s || '—'; }
  function statusBadge(s) {
    const key = workflowStageKey({ stage: s });
    const cls = ({ pendingassignment: 'bg-purple-100 text-purple-700', pendingmaker: 'bg-orange-100 text-orange-700', withfinnone: 'bg-blue-100 text-blue-700', completed: 'bg-green-100 text-green-700' })[key] || 'bg-gray-100 text-gray-600';
    return `<span class="${cls} px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap">${escapeHtml(statusLabel(key))}</span>`;
  }
  function assignedToLabel(app) {
    const s = workflowStageKey(app);
    if (s === 'PENDING_ASSIGNMENT') return 'RFO Lead';
    if (s === 'PENDING_MAKER') return app.assignedMakerName || 'RFO Processor';
    if (s === 'PENDING_CHECKER') return 'FinnOne';
    return '—';
  }
  function stageLabel(stage) { return statusLabel(workflowStageKey({ stage })); }
  function finnOneStatusLabel(app) { return app.finnOneStatus || '—'; }
  function outcomeLabel(app) {
    if (app.outcome === 'rejected') return 'Rejected';
    if (app.outcome === 'accepted') return 'Approved';
    return '—';
  }
  function outcomeBadge(app) {
    if (app.outcome === 'rejected') return '<span class="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-[10px] font-semibold">Rejected</span>';
    if (app.outcome === 'accepted') return '<span class="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-[10px] font-semibold">Approved</span>';
    return '<span class="text-gray-400">—</span>';
  }
  function decisionDetails(app) {
    if (app.outcome === 'rejected') return app.makerComment || (app.rejectionReasonCodes || []).join(', ') || 'Rejected without a recorded reason';
    if (app.outcome === 'accepted') return app.makerComment || 'Approved by RFO Processor';
    return app.makerComment || '—';
  }
  function discrepancyBadge(app) { const count = Number(app.flaggedDocumentCount || 0); return count > 0 ? `<span title="${count} discrepancy item(s)" class="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-[10px] font-semibold">Yes (${count})</span>` : '<span class="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-[10px] font-medium">No</span>'; }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[c])); }
  function submittedDate(app) {
    const value = app.firstReceivedAt || app.lastEventAt || app.applicationCreatedAt || app.aiCompletedAt || '';
    const parsed = new Date(value.replace(/,(?=\s*\d{1,2}:)/, ''));
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  function formatDateTime(value) { if (!value) return '—'; const d = new Date(value); return Number.isNaN(d.getTime()) ? value : d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }); }
  function appHaystack(app) { return [applicationId(app), app.customerName, app.emiratesId, app.subProduct, app.submittedByName, app.branchName, app.branchId, app.firstReceivedAt, app.lastEventAt, app.applicationCreatedAt, app.aiCompletedAt, finnOneStatusLabel(app), statusLabel(workflowStageKey(app)), assignedToLabel(app), outcomeLabel(app), (app.rejectionReasonCodes || []).join(' '), app.makerComment].join(' ').toLowerCase(); }
  function getTrackerApps() {
    const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    return APPLICATIONS.filter(a => (activeStage === 'all' || workflowStageKey(a) === activeStage) && (!q || appHaystack(a).includes(q)));
  }

  const selectedAssignmentIds = new Set();
  const FINNONE_STATUS_OPTIONS = ['In Process', 'RFF Creation', 'Checker Stage', 'Approved', 'Rejected', 'Completed'];
  function finnOneStatusControl(app) {
    const role = currentUser?.role;
    if (!['RFOChecker', 'RFOLead'].includes(role) || workflowStageKey(app) === 'completed') return `<span class="text-gray-700 whitespace-nowrap">${escapeHtml(finnOneStatusLabel(app))}</span>`;
    const options = FINNONE_STATUS_OPTIONS.map(v => `<option value="${escapeHtml(v)}" ${v === finnOneStatusLabel(app) ? 'selected' : ''}>${escapeHtml(v)}</option>`).join('');
    return `<select onclick="event.stopPropagation()" onchange="updateFinnOneStatus('${escapeHtml(applicationId(app))}', this.value)" class="border border-gray-200 rounded-lg px-2 py-1.5 text-[10px] text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">${options}</select>`;
  }
  async function updateFinnOneStatus(id, value) {
    const app = APPLICATIONS.find(a => applicationId(a) === id); if (!app || !FINNONE_STATUS_OPTIONS.includes(value)) return;
    if (apiClient) {
      try {
        const updated = await apiClient.patch(`/api/v1/applications/${encodeURIComponent(id)}/finnone-status`, { status: value });
        APPLICATIONS = APPLICATIONS.map(application => applicationId(application) === id ? normalizeApp(updated) : application);
        render(); populateReportOptions();
        toast(value === 'Completed' ? 'Application marked Completed.' : 'FinnOne status updated.');
      } catch (error) {
        toast(`Could not update FinnOne status: ${error.message}`, true);
      }
      return;
    }
    app.finnOneStatus = value;
    app.finnOneStatusAt = new Date().toISOString();
    if (value === 'Completed') {
      app.stage = 'COMPLETED'; app.stageChangedAt = app.finnOneStatusAt; app.finnOneStage = 'COMPLETED'; app.completedAt = app.finnOneStatusAt;
      if (!app.outcome && app.makerDecision === 'approved') app.outcome = 'accepted';
      if (!app.outcome && app.makerDecision === 'rejected') app.outcome = 'rejected';
    } else if (app.makerDecision && !['PENDING_ASSIGNMENT', 'PENDING_MAKER'].includes(workflowStageKey(app))) {
      app.stage = 'CHECKER_REVIEW'; app.stageChangedAt = app.finnOneStatusAt; app.finnOneStage = 'CHECKER'; app.completedAt = null;
    }
    saveApplications(); render(); populateReportOptions(); toast(value === 'Completed' ? 'Application marked Completed.' : 'FinnOne status updated.');
  }
  function updateLeadAssignmentUI() {
    const pending = APPLICATIONS.filter(a => workflowStageKey(a) === 'PENDING_ASSIGNMENT');
    const countEl = document.getElementById('pendingAssignmentCount'); if (countEl) countEl.textContent = pending.length;
    const selected = [...selectedAssignmentIds].filter(id => pending.some(a => applicationId(a) === id));
    [...selectedAssignmentIds].forEach(id => { if (!selected.includes(id)) selectedAssignmentIds.delete(id); });
    const selectedEl = document.getElementById('selectedAssignmentCount'); if (selectedEl) selectedEl.textContent = `${selected.length} selected`;
    const btn = document.getElementById('assignSelectedBtn'); const processor = document.getElementById('processorSelect'); if (btn) btn.disabled = selected.length === 0 || !processor?.value;
    const alert = document.getElementById('leadAlert'); if (alert) { alert.classList.toggle('hidden', pending.length < 20); const c = document.getElementById('leadAlertCount'); if (c) c.textContent = pending.length; }
    const all = document.getElementById('selectAllPending'); if (all) { const visible = getTrackerApps().filter(a => workflowStageKey(a) === 'PENDING_ASSIGNMENT'); all.checked = visible.length > 0 && visible.every(a => selectedAssignmentIds.has(applicationId(a))); all.indeterminate = visible.some(a => selectedAssignmentIds.has(applicationId(a))) && !all.checked; }
  }
  function toggleAssignmentSelection(id, checked) { if (checked) selectedAssignmentIds.add(id); else selectedAssignmentIds.delete(id); updateLeadAssignmentUI(); }
  function toggleSelectAllPending(checked) { getTrackerApps().filter(a => workflowStageKey(a) === 'PENDING_ASSIGNMENT').forEach(a => checked ? selectedAssignmentIds.add(applicationId(a)) : selectedAssignmentIds.delete(applicationId(a))); render(); }
  async function assignSelectedApplications() {
    const processor = document.getElementById('processorSelect').value;
    if (!processor) { toast('Select an RFO Processor first.', true); return; }
    const ids = [...selectedAssignmentIds];
    if (!ids.length) { toast('Select at least one pending-assignment application.', true); return; }
    if (apiClient) {
      try {
        const result = await apiClient.post('/api/v1/applications/assignments', { applicationIds: ids, makerEmail: processor });
        const updates = new Map(result.items.map(app => {
          const normalized = normalizeApp(app);
          return [applicationId(normalized), normalized];
        }));
        APPLICATIONS = APPLICATIONS.map(app => updates.get(applicationId(app)) || app);
        selectedAssignmentIds.clear();
        render(); populateReportOptions();
        toast(`${result.updatedCount} application${result.updatedCount === 1 ? '' : 's'} assigned to ${processor}.`);
      } catch (error) {
        toast(`Could not assign applications: ${error.message}`, true);
      }
      return;
    }
    const makerOption = document.getElementById('processorSelect').selectedOptions[0];
    if (!makerOption?.dataset.makerOid || !currentUser?.oid) {
      toast("Assignment requires the authenticated user's Entra OID and a signed-in RFO Maker.", true);
      return;
    }
    let updated = 0;
    APPLICATIONS.forEach(app => { if (ids.includes(applicationId(app)) && workflowStageKey(app) === 'PENDING_ASSIGNMENT') { app.assignedMakerOid = makerOption.dataset.makerOid; app.assignedMakerName = makerOption.textContent; app.assignedByOid = currentUser.oid; app.stage = 'MAKER_REVIEW'; app.stageChangedAt = new Date().toISOString(); app.assignedAt = app.stageChangedAt; updated++; } });
    if (!updated) { toast('Select at least one pending-assignment application.', true); return; }
    selectedAssignmentIds.clear(); saveApplications(); render(); populateReportOptions(); toast(`${updated} application${updated === 1 ? '' : 's'} assigned to ${processor}.`);
  }
  document.getElementById('processorSelect')?.addEventListener('change', updateLeadAssignmentUI);
  const assignSelectedBtn = document.getElementById('assignSelectedBtn');
  if (assignSelectedBtn) assignSelectedBtn.onclick = assignSelectedApplications;

  function render() {
    const apps = getTrackerApps();
    document.getElementById('resultsCount').textContent = apps.length;
    const body = document.getElementById('resultsBody');
    if (!apps.length) { body.innerHTML = '<tr><td colspan="14" class="py-12 text-center text-gray-500 text-[13px]">No applications match the selected filters.</td></tr>'; updateLeadAssignmentUI(); return; }
    body.innerHTML = apps.map(a => {
      const detail = decisionDetails(a); const pending = workflowStageKey(a) === 'PENDING_ASSIGNMENT'; const assigned = assignedToLabel(a);
      const action = workflowStageKey(a) === 'PENDING_MAKER' ? `<a href="maker?app=${encodeURIComponent(applicationId(a))}" onclick="event.stopPropagation()" class="whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 px-2.5 py-1.5 text-[10px] font-semibold"><i class="fas fa-arrow-right mr-1"></i>Open Maker</a>` : '<span class="text-gray-400">—</span>';
      return `<tr class="border-b border-gray-50 hover:bg-gray-50 align-top">
      <td class="py-3 px-3 text-center">${pending ? `<input type="checkbox" class="field-check" ${selectedAssignmentIds.has(applicationId(a)) ? 'checked' : ''} onchange="toggleAssignmentSelection('${escapeHtml(applicationId(a))}',this.checked)">` : '<span class="text-gray-300">—</span>'}</td><td class="py-3 px-2 text-blue-600 font-medium whitespace-nowrap">${escapeHtml(applicationId(a))}</td><td class="py-3 text-gray-800">${escapeHtml(a.customerName || '—')}</td><td class="py-3 text-gray-600">${escapeHtml(a.emiratesId || '—')}</td><td class="py-3 text-gray-600">${escapeHtml(a.branchId || a.branchName || '—')}</td><td class="py-3 text-gray-500 whitespace-nowrap">${escapeHtml(formatDateTime(a.firstReceivedAt || a.lastEventAt || a.applicationCreatedAt || a.aiCompletedAt))}</td><td class="py-3">${finnOneStatusControl(a)}</td><td class="py-3">${statusBadge(a.stage)}</td><td class="py-3">${discrepancyBadge(a)}</td><td class="py-3 text-gray-700 font-semibold">${escapeHtml(a.latestRunId || (a.aiRunCount || '—'))}</td><td class="py-3 text-gray-700 font-medium whitespace-nowrap">${escapeHtml(assigned)}</td><td class="py-3">${outcomeBadge(a)}</td><td class="py-3 text-gray-600"><div class="decision-text" title="${escapeHtml(detail)}">${escapeHtml(detail)}</div></td><td class="py-3 px-5">${action}</td>
    </tr>`;
    }).join('');
    updateLeadAssignmentUI(); updateReportCount();
  }
  function clearTrackerFilters() { document.getElementById('searchInput').value = ''; activeStage = 'all'; document.querySelectorAll('.status-pill').forEach(x => x.classList.toggle('active', x.dataset.stage === 'all')); render(); }
  function resetDemoState() { localStorage.removeItem(STORAGE_KEY); APPLICATIONS = loadApplications(); selectedAssignmentIds.clear(); render(); populateReportOptions(); toast('Demo workflow state reset.'); }

  document.getElementById('searchInput').addEventListener('input', render);
  document.querySelectorAll('.status-pill').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.status-pill').forEach(x => x.classList.remove('active')); b.classList.add('active'); activeStage = b.dataset.stage; render(); }));

  const STATUS_OPTIONS = [['PENDING_ASSIGNMENT', 'Pending Assignment'], ['PENDING_MAKER', 'Pending at Maker'], ['PENDING_CHECKER', 'With FinnOne – Checker Stage'], ['COMPLETED', 'Completed']];
  const REPORT_FIELDS = [
    ['applicationId', 'Application ID', true], ['customerName', 'Customer', true], ['emiratesId', 'Emirates ID', true], ['subProduct', 'Sub-Product', true], ['submittedByName', 'Submitted By', true], ['branchName', 'Branch Name', true], ['branchId', 'Branch ID', false], ['firstReceivedAt', 'First Received', true], ['finnOneStatus', 'FinnOne Status', true], ['stage', 'Stage', true], ['flaggedDocumentCount', 'Flagged Documents', true], ['aiRunCount', 'AI Runs / Latest Run ID', false], ['assignedMakerName', 'Assigned RFO Processor', true], ['outcome', 'Outcome', true], ['makerComment', 'Maker Comment', true], ['rejectionReasonCodes', 'Rejection Reason Codes', false], ['completedAt', 'Completed Date & Time', true]
  ];
  function openReportPanel() { populateReportOptions(); document.getElementById('reportOverlay').classList.add('open'); document.getElementById('reportPanel').classList.add('open'); updateReportCount(); }
  function closeReportPanel() { document.getElementById('reportOverlay').classList.remove('open'); document.getElementById('reportPanel').classList.remove('open'); }
  function uniqueValues(key, transform) { return [...new Set(APPLICATIONS.map(a => transform ? transform(a) : (a[key] || '')).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b))); }
  function fillSelect(id, values, first) { const el = document.getElementById(id), current = el.value; el.innerHTML = `<option value="all">${first}</option>` + values.map(v => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join(''); if ([...el.options].some(o => o.value === current)) el.value = current; }
  function populateReportOptions() {
    if (!document.getElementById('reportStatusChecks').children.length) { document.getElementById('reportStatusChecks').innerHTML = STATUS_OPTIONS.map(([v, l]) => `<label class="flex items-center gap-2 text-[11px] text-gray-700"><input class="report-status field-check" type="checkbox" value="${v}" checked>${l}</label>`).join(''); }
    if (!document.getElementById('reportFieldChecks').children.length) { document.getElementById('reportFieldChecks').innerHTML = REPORT_FIELDS.map(([v, l, checked]) => `<label class="flex items-start gap-2 text-[10px] text-gray-700 leading-4"><input class="report-field field-check mt-0.5" type="checkbox" value="${v}" ${checked ? 'checked' : ''}>${l}</label>`).join(''); }
    fillSelect('reportSubProduct', uniqueValues('subProduct'), 'All sub-products');
    fillSelect('reportBranch', uniqueValues('branchName', a => a.branchName || a.branchId), 'All branches');
    fillSelect('reportSubmittedBy', uniqueValues('submittedByName'), 'All submitters');
    fillSelect('reportFinnOne', uniqueValues('finnOneStatus', finnOneStatusLabel), 'All FinnOne statuses');
    document.querySelectorAll('#reportPanel input,#reportPanel select').forEach(el => { if (!el.dataset.bound) { el.addEventListener('change', updateReportCount); el.dataset.bound = '1'; } });
  }
  function resetReportFilters() {
    document.querySelector('input[name="reportScope"][value="all"]').checked = true;
    document.querySelectorAll('.report-status').forEach(x => x.checked = true);
    ['reportOutcome', 'reportDiscrepancy', 'reportSubProduct', 'reportBranch', 'reportSubmittedBy', 'reportFinnOne'].forEach(id => document.getElementById(id).value = 'all');
    document.getElementById('reportDateFrom').value = ''; document.getElementById('reportDateTo').value = ''; updateReportCount();
  }
  function setAllFields(value) { document.querySelectorAll('.report-field').forEach(x => x.checked = value); }
  function selectedStages() { return [...document.querySelectorAll('.report-status:checked')].map(x => x.value); }
  function selectedFields() { return [...document.querySelectorAll('.report-field:checked')].map(x => x.value); }
  function getReportApps() {
    const scope = document.querySelector('input[name="reportScope"]:checked')?.value || 'all';
    let apps = scope === 'current' ? getTrackerApps().slice() : APPLICATIONS.slice();
    const stages = selectedStages(); if (stages.length) apps = apps.filter(a => stages.includes(workflowStageKey(a))); else apps = [];
    const outcome = document.getElementById('reportOutcome').value; if (outcome !== 'all') apps = apps.filter(a => outcome === 'pending' ? !a.outcome : a.outcome === outcome);
    const disc = document.getElementById('reportDiscrepancy').value; if (disc !== 'all') apps = apps.filter(a => disc === 'yes' ? Number(a.flaggedDocumentCount) > 0 : Number(a.flaggedDocumentCount || 0) === 0);
    const filters = [['reportSubProduct', a => a.subProduct || ''], ['reportBranch', a => a.branchName || a.branchId || ''], ['reportSubmittedBy', a => a.submittedByName || ''], ['reportFinnOne', a => finnOneStatusLabel(a)]];
    filters.forEach(([id, getter]) => { const value = document.getElementById(id).value; if (value !== 'all') apps = apps.filter(a => getter(a) === value); });
    const from = document.getElementById('reportDateFrom').value, to = document.getElementById('reportDateTo').value;
    if (from) { const d = new Date(from + 'T00:00:00'); apps = apps.filter(a => { const x = submittedDate(a); return x && x >= d; }); }
    if (to) { const d = new Date(to + 'T23:59:59'); apps = apps.filter(a => { const x = submittedDate(a); return x && x <= d; }); }
    return apps;
  }
  function updateReportCount() { const el = document.getElementById('reportCount'); if (el) el.textContent = getReportApps().length; }
  function previewReportRows() { updateReportCount(); toast(`${getReportApps().length} applications match the report filters.`); }
  function fieldLabel(key) { return REPORT_FIELDS.find(x => x[0] === key)?.[1] || key; }
  function fieldValue(app, key) {
    const map = { applicationId: applicationId(app), customerName: app.customerName, emiratesId: app.emiratesId, subProduct: app.subProduct, submittedByName: app.submittedByName, branchName: app.branchName, branchId: app.branchId, firstReceivedAt: formatDateTime(app.firstReceivedAt), finnOneStatus: finnOneStatusLabel(app), stage: statusLabel(workflowStageKey(app)), flaggedDocumentCount: Number(app.flaggedDocumentCount) > 0 ? `Yes (${app.flaggedDocumentCount})` : 'No', aiRunCount: app.latestRunId || app.aiRunCount, assignedMakerName: app.assignedMakerName || '—', outcome: outcomeLabel(app), makerComment: app.makerComment || '—', rejectionReasonCodes: (app.rejectionReasonCodes || []).join(', '), completedAt: formatDateTime(app.completedAt) };
    return map[key] ?? '—';
  }
  function reportFilterSummary() {
    const parts = []; const checked = selectedStages(); if (checked.length !== STATUS_OPTIONS.length) parts.push('Stages: ' + checked.map(statusLabel).join(', '));
    const outcome = document.getElementById('reportOutcome').value; if (outcome !== 'all') parts.push('Outcome: ' + outcome);
    const disc = document.getElementById('reportDiscrepancy').value; if (disc !== 'all') parts.push('Discrepancy: ' + disc);
    [['reportSubProduct', 'Sub-product'], ['reportBranch', 'Branch'], ['reportSubmittedBy', 'Submitted by'], ['reportFinnOne', 'FinnOne']].forEach(([id, l]) => { const v = document.getElementById(id).value; if (v !== 'all') parts.push(`${l}: ${v}`); });
    const from = document.getElementById('reportDateFrom').value, to = document.getElementById('reportDateTo').value; if (from || to) parts.push(`Submitted: ${from || 'start'} to ${to || 'today'}`);
    return parts.length ? parts.join(' · ') : 'All applications';
  }
  function fileStamp() { return new Date().toISOString().replace(/[:T]/g, '-').slice(0, 16); }
  function validateReport() { const apps = getReportApps(), fields = selectedFields(); if (!apps.length) { toast('No applications match the report filters.', true); return null; } if (!fields.length) { toast('Select at least one report field.', true); return null; } return { apps, fields }; }
  function exportReportExcel() {
    const data = validateReport(); if (!data) return; const rows = data.apps.map(a => Object.fromEntries(data.fields.map(k => [fieldLabel(k), fieldValue(a, k)])));
    const ws = XLSX.utils.json_to_sheet(rows); ws['!cols'] = data.fields.map(k => ({ wch: Math.min(Math.max(fieldLabel(k).length + 2, k.includes('Comments') || k === 'rejectionReason' ? 42 : 16), 55) }));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Applications');
    const summary = XLSX.utils.aoa_to_sheet([['Sukkuk Application Report'], ['Generated', new Date().toLocaleString()], ['Application Count', data.apps.length], ['Filters', reportFilterSummary()]]); XLSX.utils.book_append_sheet(wb, summary, 'Report Summary');
    XLSX.writeFile(wb, `sukkuk-application-report-${fileStamp()}.xlsx`); toast(`Exported ${data.apps.length} applications to Excel.`);
  }
  function exportReportPDF() {
    const data = validateReport(); if (!data) return; const format = data.fields.length > 11 ? 'a3' : 'a4'; const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format });
    pdf.setFontSize(15); pdf.setTextColor(27, 62, 197); pdf.text('Sukkuk — Application Report', 14, 16); pdf.setFontSize(8.5); pdf.setTextColor(90); pdf.text(`${data.apps.length} applications · Generated ${new Date().toLocaleString()}`, 14, 22); pdf.text(pdf.splitTextToSize(reportFilterSummary(), format === 'a3' ? 380 : 265), 14, 27);
    autoTable(pdf, { startY: 35, head: [data.fields.map(fieldLabel)], body: data.apps.map(a => data.fields.map(k => String(fieldValue(a, k)))), headStyles: { fillColor: [41, 82, 232], textColor: 255, fontSize: data.fields.length > 11 ? 6.5 : 7.5 }, bodyStyles: { fontSize: data.fields.length > 11 ? 6.2 : 7.2, valign: 'top' }, alternateRowStyles: { fillColor: [248, 250, 255] }, styles: { overflow: 'linebreak', cellPadding: 1.5 }, margin: { left: 10, right: 10 } });
    pdf.save(`sukkuk-application-report-${fileStamp()}.pdf`); toast(`Exported ${data.apps.length} applications to PDF.`);
  }
  function toast(message, error = false) { const el = document.getElementById('toast'); el.textContent = message; el.className = `fixed bottom-6 left-1/2 -translate-x-1/2 ${error ? 'bg-red-700' : 'bg-gray-900'} text-white px-5 py-3 rounded-lg shadow-lg text-[13px] z-[100] transition-opacity duration-200 toast-show`; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('toast-show'), 2600); }

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeReportPanel(); });
  if (currentUser && !['RFOLead'].includes(currentUser.role)) {
    const assignmentPanel = document.getElementById('leadAssignmentPanel');
    if (assignmentPanel) assignmentPanel.classList.add('hidden');
  }
  if (apiClient) {
    const resultsBody = document.getElementById('resultsBody');
    if (resultsBody) resultsBody.innerHTML = '<tr><td colspan="14" class="py-12 text-center text-gray-500">Loading applications…</td></tr>';
    apiClient.get('/api/v1/applications?offset=0&limit=500')
      .then(async result => {
        const items = Array.isArray(result)
          ? result
          : Array.isArray(result?.items)
            ? result.items
            : result?.type === 'Case' || result?.applicationId
              ? [result]
              : null;
        if (!items) throw new Error('The applications API returned an unexpected response.');
        APPLICATIONS = items.map(normalizeApp);
        populateReportOptions();
        render();
        if (currentUser && ['RFOLead'].includes(currentUser.role)) {
          const makerPage = await apiClient.get('/api/v1/users?role=RFOMaker&offset=0&limit=100');
          const processorSelect = document.getElementById('processorSelect');
          if (processorSelect) {
            const eligibleMakers = makerPage.items.filter(maker => maker.oid);
            processorSelect.innerHTML = '<option value="">Select RFO Processor</option>' +
              (eligibleMakers.length
                ? eligibleMakers.map(maker => `<option value="${escapeHtml(maker.email)}" data-maker-oid="${escapeHtml(maker.oid)}">${escapeHtml(maker.displayName || maker.email)}</option>`).join('')
                : '<option value="" disabled>No signed-in RFO Makers available</option>');
            processorSelect.disabled = eligibleMakers.length === 0;
            updateLeadAssignmentUI();
          }
        }
      })
      .catch(error => {
        if (resultsBody) resultsBody.innerHTML = `<tr><td colspan="14" class="py-12 text-center text-red-600">Could not load applications: ${escapeHtml(error.message)}</td></tr>`;
        toast(`Could not load applications: ${error.message}`, true);
      });
  } else {
    populateReportOptions(); render();
  }

}
