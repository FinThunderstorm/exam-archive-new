export const formatDate = (date: Date) =>
  date
    .toTemporalInstant()
    .toZonedDateTimeISO('Europe/Helsinki')
    .toPlainDate()
    .toString()
