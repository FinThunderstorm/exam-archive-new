const SMALL_SET_COURSE_IDS = ['3', '40', '46', '55']

exports.pickSeedSet = (rows, courseIdOf) =>
  process.env.SEED_SET === 'small'
    ? rows.filter((row) => SMALL_SET_COURSE_IDS.includes(courseIdOf(row)))
    : rows
