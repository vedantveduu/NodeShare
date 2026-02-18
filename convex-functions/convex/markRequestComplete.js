
import { mutation } from "./_generated/server";

export default mutation(async ({ db }, { request_id, host_id, output }) => {
  await db.patch(request_id, { 'complete_flag': true, 'response': output })
  // patch the in_progress_flag to let the world know that the machine is free again

  // return row
  const assoc_compute_request = await db.query('available_compute_request')
    .filter(q => q.eq(q.field('host_id'), host_id))
    .unique()

  // return assoc_compute_request
  // return assoc_compute_request
  if (assoc_compute_request) {
    await db.patch(assoc_compute_request._id, { 'in_progress_flag': false })
  } else {
    console.log("Host not found, possibly cleaned up or offline. Host ID:", host_id);
  }

});