import System;
import System.Windows.Forms;
import Sony.Vegas;

// ---------------------------------------------------------
/* Console message */
MessageBox.Show(
"If you enjoy my work. plz donate my work.\n" +
"Your donate can make a significant difference."
);

// ---------------------------------------------------------
try {

    var vegas = new Vegas();

    // Get first video track
    var track = vegas.Project.Tracks[0];
    if (track == null) throw "No track found.";

    // Get first video event
    var ev = track.Events[0];
    if (ev == null) throw "No event found.";

    // ---------------------------------------------------------
    // 1. APPLY VIDEO FX (example: Brightness & Contrast)
    // ---------------------------------------------------------
    var fx = vegas.VideoFX.FindChildByName("Brightness and Contrast");
    if (fx == null) throw "FX not found.";

    var fxEvent = new Effect(fx);
    ev.Effects.Add(fxEvent);

    // Modify parameter (example)
    var param = fxEvent.Parameters.FindByName("Brightness");
    param.Value = 0.5;

    // ---------------------------------------------------------
    // 2. PAN/CROP ANIMATION (Bezier curve)
    // ---------------------------------------------------------
    var pan = ev.PanCrop;
    var keyframes = pan.Keyframes;

    // Clear old keyframes
    keyframes.Clear();

    // Start keyframe
    var kf1 = new PanCropKeyframe(Timecode.FromSeconds(0));
    kf1.Smoothness = 1.0;    // Bezier smooth
    kf1.Width = 1.0;         // scale 0 → 1 (example)
    keyframes.Add(kf1);

    // End keyframe
    var kf2 = new PanCropKeyframe(Timecode.FromSeconds(2));
    kf2.Smoothness = 1.0;    // Bezier smooth
    kf2.Width = 0.0;
    keyframes.Add(kf2);

    MessageBox.Show("Bezier animation applied.");

}
// ---------------------------------------------------------
catch (e) {
    MessageBox.Show("Error: " + e);
}
