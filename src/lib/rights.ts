/**
 * Who owns client footage. TJ's rule, 2026-12-25 (playbook doc 36). Never write that a client "owns" a finished film.
 */
const LICENSE = 'You get an unlimited, permanent license to use the finished film.';

export const FOOTAGE_RIGHTS_ANSWER = `${LICENSE} Semper Fi Media owns all rights in the film and the footage, including copyright and monetization, unless you buy out the raw footage at 100% of the project cost. A buyout transfers all of those rights to you, and Semper Fi Media keeps none.`;

export const BUYOUT_NOTE =
  'Transfers all rights in the film and the footage to you, including copyright and monetization. Semper Fi Media keeps none.';

/** The one exception, approved by TJ 2026-12-25: crew hired by the day, with no editing by us (template 36). */
export const CAMERA_ONLY_RIGHTS_QUESTION = 'Who owns the footage on a camera-only day?';
export const CAMERA_ONLY_RIGHTS_ANSWER =
  'The production does, once the invoice is paid in full. That includes copyright and monetization, with no buyout fee. We may show short clips in our portfolio after your project is public, unless you tell us in writing before the shoot that it is confidential. If we edit the film too, our standard rights policy applies.';
