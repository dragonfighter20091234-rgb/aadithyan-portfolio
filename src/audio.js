// Replace this path with a licensed, compressed ambient track under public/assets/.
const MUSIC_SOURCE = `${import.meta.env.BASE_URL}assets/replace-with-licensed-track.mp3`;

export function createAudio(onStateChange = () => {}) {
  let track;
  let ready = false;
  let failed = false;

  function disable() {
    track?.stop();
    onStateChange("off");
  }

  function enable() {
    if (failed || !MUSIC_SOURCE) {
      onStateChange("unavailable");
      return Promise.resolve(false);
    }
    if (ready && track) {
      track.play();
      return Promise.resolve(true);
    }
    if (track) return Promise.resolve(false);

    return import("howler").then(
      ({ Howl, Howler }) =>
        new Promise((resolve) => {
          track = new Howl({
            src: [MUSIC_SOURCE],
            loop: true,
            volume: 0.16,
            preload: true,
            onload: () => {
              ready = true;
              track.play();
              resolve(true);
            },
            onloaderror: () => {
              failed = true;
              onStateChange("unavailable");
              resolve(false);
            },
            onplay: () => onStateChange("on"),
            onstop: () => onStateChange("off"),
            onplayerror: () => {
              onStateChange("off");
              Howler.once("unlock", () => track?.play());
            },
          });
        }),
    );
  }

  return { enable, disable };
}
