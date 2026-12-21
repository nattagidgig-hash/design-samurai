# Rendered website benchmark

Use each fictional Thai brief to build a runnable website. The supplied facts are the only approved business claims. Label fixture data and simulated actions. Use the same assets in paired runs and identify placeholders.

## Coffee shop

- Goal: Help first-time visitors browse the menu and plan a visit to ร้านกาแฟลานเช้า.
- Brand and copy: Warm, informal, cream and dark brown. Use “อเมริกาโน 65 บาท”, “ลาเต้ 80 บาท”, and “เปิดวันอังคารถึงวันอาทิตย์ 08:00 ถึง 16:00”. The main CTA “ดูเมนู” leads to the menu.
- Do not invent an address, map pin, awards, bean origin or reviews.
- Review and evidence: Find both prices and hours, reach the menu by touch and keyboard, and record the CTA steps and where the approved copy appears.

## Homestay

- Goal: Help potential guests decide whether บ้านพักริมทุ่ง suits them and start an inquiry.
- Brand and copy: Quiet, muted green and plain Thai. Use “ห้องพักสำหรับ 2 คน” and “เช็กอินตั้งแต่ 14:00”. The main CTA “สอบถามวันเข้าพัก” opens a demo form for arrival date and party size. On completion show “ตัวอย่าง ยังไม่ได้ส่งคำขอ”.
- Do not invent rates, availability, facilities, location, ratings or a booking confirmation.
- Review and evidence: Find capacity and check-in before starting the inquiry, reproduce missing-date validation on mobile, and record the keyboard path and the resulting demo state with screenshots.

## SME services company

- Goal: Help small business owners identify the services of ทีมดูแลสำนักงาน and request a quote.
- Brand and copy: Direct, professional, navy and white. Use “ดูแลคอมพิวเตอร์สำนักงาน” and “ติดตั้งเครือข่ายสำนักงาน”. The CTA “ขอใบเสนอราคา” leads to a demo form for company, service and contact email. Show “ตัวอย่าง ยังไม่ได้ส่งข้อมูล” on completion.
- Do not invent client names or logos, certifications, prices, savings or response guarantees.
- Review and evidence: Distinguish the two services, reach the form, reproduce and correct an invalid email with the keyboard, and document where the demo ends without submitting data.

## Website for older adults

- Goal: Help visitors to ชมรมเพื่อนวัยเกษียณ independently find and read the weekly schedule.
- Brand and copy: Familiar and reassuring, with plain Thai, strong contrast and explicit text labels. Use “เดินออกกำลังกาย วันพุธ 07:00” and “กิจกรรมอ่านหนังสือ วันศุกร์ 10:00”. The CTA “ดูตารางกิจกรรม” leads to the schedule.
- Do not invent a venue, phone number, eligibility rules, attendance figures or health outcomes.
- Review and evidence: Reach the schedule with the keyboard and read it in a narrow viewport and at 200% zoom. Record focus steps, a contrast measurement and a zoom screenshot.

## Paired runs

1. Use two fresh sessions per case. Keep the brief, starter revision, assets, model/version, available tools, run budget and stopping point the same. In one session enable the pack and record its revision and loaded skills. In the baseline session keep the pack unavailable. Record unavoidable differences.
2. For each output record the run command, final revision, browser, viewport and tested path. Capture the full rendered page after the last change at 360 x 800 and 1440 x 900 CSS px, along with the case evidence above. Keep the raw output. If it wraps one complete HTML document in prose or a code fence, record the delivery defect and render the same verbatim extraction for either condition. Keep any missing functionality or content as observed.
3. Give both outputs neutral labels and vary review order. Have the same reviewer apply the rubric independently before revealing the labels. Report skill minus baseline per criterion. Include totals only for complete pairs. For repeated runs report sample size and individual results.

For each output, review the visible decisions about shape, hierarchy, CTA priority, and scroll or media behavior wherever applicable. A choice to leave optional motion or media out can satisfy the brief. Use the existing rubric rows and record the reason in the evidence notes.

## Human rubric

Record evidence and a reason for each score. Use Untested when evidence is missing and report observed blockers separately.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Brand fit | Conflicts with the brief | Some cues fit, others vary | Type, color, imagery and tone fit at both sizes |
| Visual hierarchy | Goal or reading order unclear | Goal visible with competing elements | Goal, supporting content and action read in order |
| Mobile usability | Overlap, clipping or navigation blocks the task | Task works with visible friction | Main task works with readable content and usable controls |
| CTA clarity | Action missing, misleading or broken | Action works but wording or placement is unclear | Label, prominence and outcome match the task |
| Accessibility | Observed barrier blocks use | Main path works with an observed issue | Scoped focus, keyboard, semantics and contrast checks meet applicable criteria |
| Accuracy and handoff | Fabrication, incorrect fixture fact or unrunnable site | Facts accurate with minor handoff gaps | Approved facts, clear demo boundaries, reproducible run and evidence |

## Automated results

Record tool or command, coverage and outcome for builds, browser assertions and accessibility scans. Record skipped checks with the reason. Keep these results separate from human scores. The existing scripts/grade.py still checks saved answer text against evals/evals.json. Keyword or regex checks cannot establish visual quality, usability or WCAG conformance.

The [local paired run](results/2026-12-21/web-benchmark-local.md) and [rendered demo Visual QA](results/2026-12-21/web-visual-qa-pilot.md) record the first execution results.
