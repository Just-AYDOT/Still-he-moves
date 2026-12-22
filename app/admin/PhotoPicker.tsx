/* eslint-disable @next/next/no-img-element */
import { matchPhoto, photoById, sizedSrc, STORY_PHOTOS } from "@/lib/photos";
import type { Story } from "@/lib/types";
import { storyPhotoPickAction } from "./actions";

// The stock photo shown with a story. It is matched to the story's words; the team checks it fits and can pick another.
export default function PhotoPicker({ s }: { s: Story }) {
  if (s.has_photo) return null; // the storyteller's own photo leads
  const now = matchPhoto(s);
  const picked = !!photoById(s.photo_id);
  return (
    <div className="admin-pick">
      <div className="admin-pick-now">
        <img src={sizedSrc(now, 240)} alt="" width={120} height={80} />
        <p className="body-s">
          <b>Photo:</b> {now.alt}. {picked ? "Picked by the team." : "Matched to the story’s words."} Check it fits what happened; never a photo that tells a different story.
        </p>
      </div>
      <details>
        <summary className="body-s">Change photo</summary>
        <form action={storyPhotoPickAction} className="admin-pick-form">
          <input type="hidden" name="id" value={s.id} />
          <label className="admin-pick-auto"><input type="radio" name="photo_id" value="" defaultChecked={!picked} /> Match to the story’s words</label>
          {Object.entries(STORY_PHOTOS).map(([kind, list]) => (
            <fieldset key={kind}>
              <legend className="body-s">{kind}</legend>
              <div className="admin-pick-grid">
                {list.map((p) => (
                  <label key={p.id} title={p.alt}>
                    <input type="radio" name="photo_id" value={p.id} defaultChecked={picked && s.photo_id === p.id} />
                    <img src={sizedSrc(p, 200)} alt={p.alt} width={100} height={66} loading="lazy" />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <button className="btn btn-outline btn-sm no-arrow">Save photo</button>
        </form>
      </details>
    </div>
  );
}
