import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { urlForCourseListing } from '@lib/courses'
import { CourseIdParams } from '@lib/types'
import { deleteCourse } from '@services/archive'
import { validateRights } from '@services/tkoUserService'

import Button from '@components/Button'

interface DeleteCourseProps {
  courseId: number
  courseName: string
}

const DeleteCourse = async ({ courseId, courseName }: DeleteCourseProps) => {
  const handleDeleteCourse = async (formData: FormData) => {
    'use server'
    const isRights = await validateRights('remove')
    if (!isRights) {
      throw new Error('Unauthorized')
    }

    const { courseId } = CourseIdParams.parse({
      courseId: formData.get('courseId')
    })

    try {
      await deleteCourse(courseId)
    } catch (e) {
      console.error(e)
      return
    }
    revalidatePath('/', 'layout')
    redirect(urlForCourseListing())
  }

  const isRights = await validateRights('remove')

  if (!isRights) {
    return null
  }

  return (
    <form action={handleDeleteCourse} aria-labelledby="deleteCourseTitle">
      <div className="flex flex-col gap-2">
        <h3
          id="deleteCourseTitle"
          className="font-serif text-xl leading-tight font-bold"
        >
          Delete course
        </h3>
        <p>Course can only be deleted after all files have been deleted.</p>
        <input hidden name="courseId" defaultValue={courseId} />
        <Button
          type="submit"
          name="deleteCourse"
          title={`Delete course "${courseName}"`}
          text={`Delete course`}
          className="w-fit text-left"
        />
      </div>
    </form>
  )
}

export default DeleteCourse
