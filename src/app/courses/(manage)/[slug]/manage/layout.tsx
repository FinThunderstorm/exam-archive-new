import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import Link from 'next/link'

import { urlForCourse, verifyCourseSlug } from '@lib/courses'
import { CourseSlugParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'

import ListingNavigation from '@components/Navigation'

export const generateMetadata = async ({
  params
}: LayoutProps<'/courses/[slug]/manage'>): Promise<Metadata> => {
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
    title: `Manage - ${course.name} - Tärpistö - TKO-äly ry`,
    description: 'The TKO-äly ry exam archive'
  }
}

const Layout = async ({
  children,
  params
}: LayoutProps<'/courses/[slug]/manage'>) => {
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
        title={`Manage course ${course.name}`}
        label={`Back to course "${course.name}"`}
        backButtonHref="/"
      >
        <Link
          href={`${urlForCourse(course.id, course.name)}/upload`}
          className="box-border bg-transparent p-3 font-serif text-gray-800 lowercase shadow-lg ring-3 ring-gray-800 ring-inset hover:bg-gray-600 hover:text-white focus:ring-gray-400"
        >
          upload
        </Link>
      </ListingNavigation>
      <main>{children}</main>
    </div>
  )
}

export default Layout
