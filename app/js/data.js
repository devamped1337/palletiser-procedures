/* Palletiser training data — Line 2 & Line 3 common jobs.
   Photo paths are relative to app/index.html */
window.TRAINING_DATA = {
  title: "Palletiser How-To",
  subtitle: "Common jobs for new operators — Line 2 & Line 3",
  disclaimer:
    "This app covers common everyday jobs only. It is not a full machine manual. If something looks unsafe, the machine is damaged, or you are unsure — stop and ask a supervisor or engineer. Line 4 is engineer-only.",
  lines: [
    {
      id: "line-2",
      name: "Line 2",
      blurb: "Finish part pallets and full machine reset.",
      status: "ready",
      procedures: [
        {
          id: "finish-part-pallet",
          title: "Finish part pallet & push out",
          when: "You have a partial pallet that needs finishing and sending out.",
          difficulty: "Common",
          time: "A few minutes",
          safety: [
            "Watch for moving conveyors and the robot area.",
            "If the machine faults or will not interlock, stop and get help — do not force it.",
          ],
          callHelpIf: [
            "HMI shows alarms you cannot clear.",
            "Pallet will not push out after the normal sequence.",
          ],
          screens: [
            "Main Siemens SIMATIC overview (machine graphic, STOP, Alarm, TIME, Log Out)",
            "Pack layer page — example: (06) 66mm 24 Pack — with Remove, Packs Reset, counters",
          ],
          steps: [
            {
              text: "Open the pack layer screen on the HMI (shows current packs / To Place / Placed).",
              photos: ["../line-2/finish-part-pallet/IMG20260710203515.jpg"],
            },
            {
              text: "If the layer or packs are incomplete and need clearing, use Remove (blue up arrow).",
              photos: ["../line-2/finish-part-pallet/IMG20260710203518.jpg"],
            },
            {
              text: "If the pack counter looks wrong, press Packs Reset (yellow), then confirm the counts make sense.",
              photos: [],
            },
            {
              text: "Finish the partial pallet and push it out to complete the run using the normal line sequence.",
              photos: [],
            },
          ],
          notes:
            "Exact buttons after Remove can vary with OEM programming. If it does not match what you were shown on induction, ask a lead operator.",
          gallery: [
            "../line-2/finish-part-pallet/IMG20260710203515.jpg",
            "../line-2/finish-part-pallet/IMG20260710203518.jpg",
          ],
        },
        {
          id: "machine-reset",
          title: "Machine reset (UniOP + buttons)",
          when: "HMI asks for a machine reset, or after a stop / rearm before going back to AUTO.",
          difficulty: "Common",
          time: "1–3 minutes",
          safety: [
            "Know where the Emergency Stop is before you start.",
            "Keep clear of moving parts while resetting.",
            "Only return to AUTO when the HMI shows OK and the area is clear.",
          ],
          callHelpIf: [
            "Reset never shows Ok on the HMI.",
            "You are not sure whether to use RESET TOTAL or RESET PREFORMER.",
            "Machine re-faults immediately after reset.",
          ],
          screens: [
            "UniOP HMI — MACHINE RESET page",
            "Message: Machine rearmed and selector in manual, press the Reset button. Wait for Ok.",
            "On-screen: RESET TOTAL / RESET PREFORMER — softkeys MANUALS | ALARMS | EXIT | AUTO",
          ],
          controls: [
            "MAN-AUTO key switch",
            "RF ARM (blue)",
            "START (green)",
            "STOP (red)",
            "RESET (green)",
            "EMERGENCY STOP (mushroom)",
          ],
          steps: [
            {
              text: "Confirm the machine is rearmed and the selector is in MANUAL.",
              photos: ["../line-2/machine-reset/IMG20260707162310.jpg"],
            },
            {
              text: "On the MACHINE RESET page, choose RESET TOTAL or RESET PREFORMER (use the one that matches the fault / what you were trained on).",
              photos: [
                "../line-2/machine-reset/IMG20260707162312.jpg",
                "../line-2/machine-reset/IMG20260707162316.jpg",
              ],
            },
            {
              text: "Press the physical green RESET button on the panel.",
              photos: [
                "../line-2/machine-reset/IMG20260707162325.jpg",
                "../line-2/machine-reset/IMG20260707162338.jpg",
              ],
            },
            {
              text: "Wait for the Ok message on the HMI before returning to AUTO.",
              photos: ["../line-2/machine-reset/IMG20260707162349.jpg"],
            },
          ],
          notes: "Do not rush back to AUTO. Wait for Ok first.",
          gallery: [
            "../line-2/machine-reset/IMG20260707162310.jpg",
            "../line-2/machine-reset/IMG20260707162312.jpg",
            "../line-2/machine-reset/IMG20260707162316.jpg",
            "../line-2/machine-reset/IMG20260707162325.jpg",
            "../line-2/machine-reset/IMG20260707162338.jpg",
            "../line-2/machine-reset/IMG20260707162349.jpg",
          ],
        },
      ],
    },
    {
      id: "line-3",
      name: "Line 3",
      blurb: "Film, patterns, part pallets, and SSCC label fails.",
      status: "ready",
      procedures: [
        {
          id: "film-roll-change",
          title: "Stretch film roll change + reset",
          when: "Film is empty / broken, or Film Broken alarm after a roll change.",
          difficulty: "Common",
          time: "5–10 minutes",
          safety: [
            "Use the key lock — open the safety gate properly.",
            "Keep hands clear of rollers and spindles.",
            "Close and lock the gate before resetting and starting.",
          ],
          callHelpIf: [
            "Film will not thread the pretension path cleanly after a few tries.",
            "Alarm will not clear after gate closed + EMERGENCY RESET + START.",
            "Any safety barrier fault you cannot reset.",
          ],
          controls: [
            "MAN / AUT / RESET",
            "OUTPUT SAFETY BARRIER OVERRIDE (key)",
            "OUTPUT SAFETY BARRIER RESET (yellow)",
            "POWER, START, EMERGENCY RESET, STOP",
          ],
          steps: [
            {
              text: "Unlock and open the safety gate. HMI may show Fence’s Gate is Open and Film Broken Alarm — that is expected while the gate is open.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184318.jpg",
                "../line-3/film-roll-change/IMG20260708184324.jpg",
              ],
            },
            {
              text: "Remove the empty cardboard core from the lower spindle.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184333.jpg",
                "../line-3/film-roll-change/IMG20260708184355.jpg",
              ],
            },
            {
              text: "Load a full stretch film roll onto the spindle.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184401.jpg",
                "../line-3/film-roll-change/IMG20260708184416.jpg",
              ],
            },
            {
              text: "Thread the film through the roller path / pretension unit the same way the old film ran.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184423.jpg",
                "../line-3/film-roll-change/IMG20260708184443.jpg",
                "../line-3/film-roll-change/IMG20260708184535.jpg",
              ],
            },
            {
              text: "Close the black plastic guard / latch.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184549.jpg",
                "../line-3/film-roll-change/IMG20260708184554.jpg",
              ],
            },
            {
              text: "Close and lock the safety gate.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184604.jpg",
                "../line-3/film-roll-change/IMG20260708184613.jpg",
              ],
            },
            {
              text: "On the control panel: press EMERGENCY RESET (blue), then START (white).",
              photos: [
                "../line-3/film-roll-change/IMG20260708184620.jpg",
                "../line-3/film-roll-change/IMG20260708184628.jpg",
              ],
            },
            {
              text: "Confirm the Film Broken alarm clears and the wrapper is ready.",
              photos: [
                "../line-3/film-roll-change/IMG20260708184634.jpg",
                "../line-3/film-roll-change/IMG20260708184639.jpg",
              ],
            },
          ],
          notes: "Match the film path to how it was before. A wrong thread path will keep breaking film.",
          gallery: [
            "../line-3/film-roll-change/IMG20260708184318.jpg",
            "../line-3/film-roll-change/IMG20260708184324.jpg",
            "../line-3/film-roll-change/IMG20260708184333.jpg",
            "../line-3/film-roll-change/IMG20260708184355.jpg",
            "../line-3/film-roll-change/IMG20260708184401.jpg",
            "../line-3/film-roll-change/IMG20260708184416.jpg",
            "../line-3/film-roll-change/IMG20260708184423.jpg",
            "../line-3/film-roll-change/IMG20260708184443.jpg",
            "../line-3/film-roll-change/IMG20260708184535.jpg",
            "../line-3/film-roll-change/IMG20260708184549.jpg",
            "../line-3/film-roll-change/IMG20260708184554.jpg",
            "../line-3/film-roll-change/IMG20260708184604.jpg",
            "../line-3/film-roll-change/IMG20260708184613.jpg",
            "../line-3/film-roll-change/IMG20260708184620.jpg",
            "../line-3/film-roll-change/IMG20260708184628.jpg",
            "../line-3/film-roll-change/IMG20260708184634.jpg",
            "../line-3/film-roll-change/IMG20260708184639.jpg",
          ],
        },
        {
          id: "load-product-pattern",
          title: "Load product / layer pattern",
          when: "Changing product or after a product change — need a new layer pattern in Robomatrix Wizard.",
          difficulty: "Common",
          time: "2–5 minutes",
          safety: [
            "Only load the pattern you have been told to run.",
            "Wait for the green tick before starting production.",
          ],
          callHelpIf: [
            "Required pattern is missing from the list.",
            "Download fails or never shows Pattern change completed.",
            "Pattern looks wrong for the product on the line.",
          ],
          screens: ["Foodmach Robomatrix Wizard"],
          steps: [
            {
              text: "Open Robomatrix Wizard on the PC / HMI used for patterns.",
              photos: ["../line-3/load-product-pattern/IMG20260630212145.jpg"],
            },
            {
              text: "Select Load a Product.",
              photos: ["../line-3/load-product-pattern/IMG20260630212226.jpg"],
            },
            {
              text: "Highlight the required pattern in the list (example: Classic 375ml 3x10 Pack 10 Layers).",
              photos: ["../line-3/load-product-pattern/IMG20260630212236.jpg"],
            },
            {
              text: "Confirm the currently loaded pattern, then press Download Product / Load Product.",
              photos: ["../line-3/load-product-pattern/IMG20260630212242.jpg"],
            },
            {
              text: "Wait for the green tick and the message Pattern change completed before running.",
              photos: [],
            },
          ],
          notes:
            "Example pattern details: box 395×332 mm, height 132 mm, 9 boxes/layer, 10 layers/pallet — yours will differ by SKU.",
          gallery: [
            "../line-3/load-product-pattern/IMG20260630212145.jpg",
            "../line-3/load-product-pattern/IMG20260630212226.jpg",
            "../line-3/load-product-pattern/IMG20260630212236.jpg",
            "../line-3/load-product-pattern/IMG20260630212242.jpg",
          ],
        },
        {
          id: "push-out-part-pallet",
          title: "Push out part pallet (product change)",
          when: "Changing product / batch and you need to clear the remaining layer and partial pallet.",
          difficulty: "Common",
          time: "A few minutes",
          safety: [
            "Stand clear while layer and pallet discharge run.",
            "Do not start AUTO until the new pattern is loaded and the area is clear.",
          ],
          callHelpIf: [
            "Discharge prompts do not appear.",
            "Pallet or layer will not discharge.",
            "You are unsure whether counts need resetting.",
          ],
          screens: [
            "Foodmach / Campari Group overview (OMAC / Layer tabs)",
            "Side menu: Robowizard, Layer Discharge, Pallet Discharge, Counts Reset",
          ],
          steps: [
            {
              text: "Select Prod Change mode (it should highlight green).",
              photos: [
                "../line-3/push-out-part-pallet/IMG20260630211759.jpg",
                "../line-3/push-out-part-pallet/IMG20260630211804.jpg",
              ],
            },
            {
              text: "When prompted Layer Discharge — Do you want to discharge the layer? — press OK.",
              photos: [
                "../line-3/push-out-part-pallet/IMG20260630211811.jpg",
                "../line-3/push-out-part-pallet/IMG20260630211852.jpg",
              ],
            },
            {
              text: "When prompted Pallet Discharge — Do you want to discharge the pallet? — press OK.",
              photos: [
                "../line-3/push-out-part-pallet/IMG20260630211929.jpg",
                "../line-3/push-out-part-pallet/IMG20260630211954.jpg",
              ],
            },
            {
              text: "Optionally use Counts Reset or the Layer tab to zero counters if needed for the new batch.",
              photos: [
                "../line-3/push-out-part-pallet/IMG20260630212059.jpg",
                "../line-3/push-out-part-pallet/IMG20260630212105.jpg",
              ],
            },
            {
              text: "Load the new product pattern via Robowizard (see Load product / layer pattern).",
              photos: [
                "../line-3/push-out-part-pallet/IMG20260630212133.jpg",
                "../line-3/push-out-part-pallet/IMG20260630212140.jpg",
              ],
            },
            {
              text: "Select Auto mode, then press Start when ready and safe.",
              photos: [],
            },
          ],
          notes: "Often done together with a pattern load. Follow the order: clear old product, then load new pattern, then AUTO.",
          gallery: [
            "../line-3/push-out-part-pallet/IMG20260630211759.jpg",
            "../line-3/push-out-part-pallet/IMG20260630211804.jpg",
            "../line-3/push-out-part-pallet/IMG20260630211811.jpg",
            "../line-3/push-out-part-pallet/IMG20260630211852.jpg",
            "../line-3/push-out-part-pallet/IMG20260630211929.jpg",
            "../line-3/push-out-part-pallet/IMG20260630211954.jpg",
            "../line-3/push-out-part-pallet/IMG20260630212059.jpg",
            "../line-3/push-out-part-pallet/IMG20260630212105.jpg",
            "../line-3/push-out-part-pallet/IMG20260630212133.jpg",
            "../line-3/push-out-part-pallet/IMG20260630212140.jpg",
          ],
        },
        {
          id: "sscc-label-failure",
          title: "SSCC label fail → manual reprint",
          when: "Automatic SSCC / label applicator fails (print or apply) and the pallet needs a label by hand.",
          difficulty: "Common fault",
          time: "5–15 minutes",
          safety: [
            "Clear alarms safely — do not reach into the applicator while it is live.",
            "Double-check item code, BBD, and pallet number before you print.",
            "Wrong SSCC = wrong pallet identity — take your time on the form.",
          ],
          callHelpIf: [
            "Alarms will not clear after applicator reset.",
            "Zebra / manual station will not print.",
            "You do not have the correct item code or production order details.",
            "Label keeps failing on every pallet (possible equipment fault).",
          ],
          screens: [
            "Siemens HMI alarms — e.g. Alarm 14: 1st Label Failed to Print",
            "Alarm 21: 2nd Label Apply Failed",
            "Alarm 20: 2nd Label Application Wrapper",
            "Manual station: Insignia / Zebra / SENOR — LINE 3 LABELLER → ZEBRA PRINTER",
          ],
          steps: [
            {
              text: "On the Siemens HMI, acknowledge / clear the Label Applicator alarms. Use Applicator Reset if needed.",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708184755.jpg",
                "../line-3/sscc-label-failure/IMG20260708184801.jpg",
                "../line-3/sscc-label-failure/IMG20260708184817.jpg",
              ],
            },
            {
              text: "Remove the failed pallet from the automatic line so the line can recover.",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708184824.jpg",
                "../line-3/sscc-label-failure/IMG20260708184913.jpg",
              ],
            },
            {
              text: "Go to the manual label station (Insignia / Zebra / SENOR).",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708184921.jpg",
                "../line-3/sscc-label-failure/IMG20260708185059.jpg",
              ],
            },
            {
              text: "Select LINE 3 LABELLER → ZEBRA PRINTER.",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708185222.jpg",
                "../line-3/sscc-label-failure/IMG20260708185229.jpg",
              ],
            },
            {
              text: "Enter / confirm Item Code (example only: 696 = Gordon’s Pink Gin 4% 330mL Glass 6x4pk). Check QTY, pallet number, Best Before, Production Order, and number of pallets.",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708185457.jpg",
                "../line-3/sscc-label-failure/IMG20260708185521.jpg",
                "../line-3/sscc-label-failure/IMG20260708185627.jpg",
              ],
            },
            {
              text: "Confirm the SSCC preview looks correct, then print.",
              photos: [
                "../line-3/sscc-label-failure/IMG20260708185645.jpg",
                "../line-3/sscc-label-failure/IMG20260708185707.jpg",
              ],
            },
            {
              text: "Apply the printed SSCC label to the pallet manually in the correct position.",
              photos: ["../line-3/sscc-label-failure/IMG20260708185733.jpg"],
            },
            {
              text: "Return the pallet to the line or send it to despatch as per site process.",
              photos: [],
            },
          ],
          notes:
            "Always match the label data to the real pallet. If anything on the form is unclear, ask before printing.",
          gallery: [
            "../line-3/sscc-label-failure/IMG20260708184755.jpg",
            "../line-3/sscc-label-failure/IMG20260708184801.jpg",
            "../line-3/sscc-label-failure/IMG20260708184817.jpg",
            "../line-3/sscc-label-failure/IMG20260708184824.jpg",
            "../line-3/sscc-label-failure/IMG20260708184913.jpg",
            "../line-3/sscc-label-failure/IMG20260708184921.jpg",
            "../line-3/sscc-label-failure/IMG20260708185059.jpg",
            "../line-3/sscc-label-failure/IMG20260708185222.jpg",
            "../line-3/sscc-label-failure/IMG20260708185229.jpg",
            "../line-3/sscc-label-failure/IMG20260708185457.jpg",
            "../line-3/sscc-label-failure/IMG20260708185521.jpg",
            "../line-3/sscc-label-failure/IMG20260708185627.jpg",
            "../line-3/sscc-label-failure/IMG20260708185645.jpg",
            "../line-3/sscc-label-failure/IMG20260708185707.jpg",
            "../line-3/sscc-label-failure/IMG20260708185733.jpg",
          ],
        },
      ],
    },
    {
      id: "line-1",
      name: "Line 1",
      blurb: "Coming soon — simple line. Photos & alarms next site visit.",
      status: "soon",
      procedures: [],
    },
    {
      id: "line-4",
      name: "Line 4",
      blurb: "Different controller setup. Engineer / specialist only — not for forklift driver fixes.",
      status: "engineer",
      procedures: [],
    },
  ],
};
