export const modules = [
  {slug:'scan-intake', name:'Scan Intake', title:'Know which scan an alert belongs to.', desc:'Keep the scanner, batch, acquisition time and source-image version with each incoming slide record.', detail:'Link an incoming scan to the acquisition settings and mapping your lab approved. Give incomplete entries a review owner before they join the queue.', checks:['Set up scanner profiles','Inspect the incoming batch','Route incomplete inputs'], action:'Inspect the fictional batch'},
  {slug:'artifact-map', name:'Artifact Map', title:'See the image behind the flag.', desc:'Compare the original scan with proposed overlays for blur, folds or incomplete capture.', detail:'Open the origin of each suggestion and check the scan version. If supporting evidence is missing, leave the finding open for technical review.', checks:['Compare original and overlay','Inspect the proposed region','Follow the source reference'], action:'Open the evidence view'},
  {slug:'rescan-queue', name:'Rescan Queue', title:'Give each slide one review owner.', desc:'Compare overlapping alerts across scanners, merge confirmed duplicates and record the lab’s decision.', detail:'Keep source alerts in the history when you reconcile a duplicate. Record priority and the handoff owner when the lab requests a rescan.', checks:['Triage the batch','Review and record a disposition','Export the reviewed record'], action:'Try the fictional queue'},
  {slug:'scanner-trends', name:'Scanner Trends', title:'See where technical issues repeat.', desc:'Review recurring image-quality issues across scanners, batches and reporting periods.', detail:'Compare reviewed cases with scan counts and evidence coverage. Open individual cases before interpreting a recurring pattern.', checks:['Compare consistent time windows','Filter by scanner or artifact','Inspect counts and denominators'], action:'Discuss reporting scope'}
];

export const scenarios = [
  {slug:'hospital-labs', name:'Hospital labs', title:'Hand off a flagged slide without losing the decision.', desc:'Give incoming reviewers the original slide evidence, the current owner and the next action.', photo:'hospital', alt:'Gloved laboratory technician handling a microscope slide', detail:'Map the point at which the outgoing shift records its disposition. Walk through one past case to see where the next technician needed to reconstruct the evidence.'},
  {slug:'scanner-networks', name:'Scanner networks', title:'Keep reviews traceable across scanners and sites.', desc:'Compare source records and ownership when batches arrive from multiple machines.', photo:'network', alt:'Rows of organized optical slide carriers at a laboratory bench', detail:'Follow a batch from each scanner to the shared review queue. Track which alerts were handled locally and which needed cross-site dispatch.'},
  {slug:'integrators', name:'Integrators', title:'Evaluate where a shared review queue fits.', desc:'Map scanner outputs, image management and handover steps before defining a pilot.', detail:'Document existing systems, available source fields and the ownership of each workflow step. Agree which supported formats and mappings can be tested during evaluation.'}
];

export const score = [
  ['Time to disposition','Active technician review time from initial review to a recorded outcome.'],
  ['Duplicate requests','Extra requests for the same work, confirmed by the technical reviewer.'],
  ['Missed requests','Reference cases warranting rescan where a request was missed.'],
  ['Reviewer agreement','Agreement on accepted, rescan requested or insufficient evidence.'],
  ['Adverse outcomes','Wrong scan association, incorrect merges, unowned items or delays.']
];

export const sources = [
  ['AIRA Matrix · AIRAQc','Artifact detection, thresholds, and flagging for reprocessing or rescan.','https://www.airamatrix.com/products/airaqc'],
  ['PathAI · ArtifactDetect','Artifact overlays and recommended actions within AISight.','https://www.pathai.com/artifactdetect'],
  ['Leica · Aperio iQC','Scanner-console alerts and rescan functions in the Aperio GT scanner family.','https://www.leicabiosystems.com/us/digital-pathology/scan/aperio-iqc-software/'],
  ['HistoQC','Open-source quality-control tools for digital slides.','https://github.com/choosehappy/HistoQC']
];

export const questions = [
  ['Who makes the final decision?','Your assigned lab staff determine technical acceptance, rescan requests and escalation.'],
  ['Which scanners can we use?','Compatibility is scoped using your scanner mix, formats, source metadata and authorized example records.'],
  ['What does the public demo contain?','Fictional records and synthetic imagery. The demo records decisions within this local preview.'],
  ['What does the paid evaluation cover?','Start with Rescan Queue on one mixed-scanner workflow. The pilot is quoted separately once the lab agrees on the scope.'],
  ['When do we share slide records?','After the data owner authorizes the agreed scope, transfer method and technical review procedure.']
];
