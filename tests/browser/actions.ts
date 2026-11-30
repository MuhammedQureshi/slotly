// Browser-only test doubles. This harness has no credentials or production API access.
export async function action(...args: unknown[]) {
  await new Promise(resolve => setTimeout(resolve, 500))
  if (sessionStorage.getItem('test-failure') === 'true') return {error:'Test failure: your changes were not saved.'}
  const fields = args.find(value => value instanceof FormData) as FormData | undefined
  const data = fields ? Object.fromEntries(fields) : args
  sessionStorage.setItem('last-test-save',JSON.stringify(data))
  window.dispatchEvent(new Event('test-save'))
  return {success:true}
}
export { action as saveShopDetails, action as saveAvailability, action as createService,
  action as updateService, action as deleteService, action as createManualBooking,
  action as cancelBooking, action as markBookingOutcome, action as savePrivateNotes,
  action as rescheduleBookingAsOwner, action as saveBranding, action as saveChangeCutoff,
  action as saveBlockedDateRange, action as removeBlockedDate, action as saveAvailabilityOverride,
  action as removeAvailabilityOverride }
