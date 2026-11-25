import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { urlForCourse, verifyCourseSlug } from '@lib/courses'
import { CourseSlugParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'

import ListingNavigation from '@components/Navigation'

export const generateMetadata = async ({
  params
}: LayoutProps<'/courses/[slug]/upload'>): Promise<Metadata> => {
  const parsedParams = CourseSlugParams.safeParse(await params)
  if (!parsedParams.success) {
    notFound()
  }
  const { id } = parsedParams.data
  const course = await getCourseInfo(id)

  if (!course) {
    notFound()
  }

  return {
    title: `Upload files - ${course.name} - Tärpistö - TKO-äly ry`,
    description: 'The TKO-äly ry exam archive'
  }
}

const Layout = async ({
  children,
  params
}: LayoutProps<'/courses/[slug]/upload'>) => {
  const parsedParams = CourseSlugParams.safeParse(await params)
  if (!parsedParams.success) {
    notFound()
  }
  const { id, courseSlug } = parsedParams.data
  const course = await getCourseInfo(id)

  if (!course) {
    notFound()
  }

  verifyCourseSlug(course.id, course.name, courseSlug)

  return (
    <div className="page-container bg-gray-50 shadow-lg">
      <ListingNavigation
        title={`Upload files to "${course.name}"`}
        label={`Back to course "${course.name}"`}
        backButtonHref={urlForCourse(course.id, course.name)}
      ></ListingNavigation>
      <main>{children}</main>
    </div>
  )
}

export default Layout
