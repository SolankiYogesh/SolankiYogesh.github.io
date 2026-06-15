const getExperience = () => {
  const startDate = new Date('2022-03-01')
  const endDate = new Date()

  const msInYear = 1000 * 60 * 60 * 24 * 365.25

  // @ts-ignore
  const diffInMs = endDate - startDate

  const totalYears = diffInMs / msInYear

  const roundedYears = Math.round(totalYears * 2) / 2

  const displayYears = Number.isInteger(roundedYears)
    ? roundedYears.toString()
    : roundedYears.toFixed(1)

  return displayYears
}
export default getExperience
