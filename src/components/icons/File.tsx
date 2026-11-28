import Image from 'next/image'

import DocumentIconFile from '@media/icon-document.svg'
import PdfIconFile from '@media/icon-pdf.svg'
import PhotoIconFile from '@media/icon-photo.svg'

interface IconProps {
  alt: string
  className: string
  ariaHidden: boolean
}

const [DocumentIcon, PdfIcon, PhotoIcon] = [
  DocumentIconFile,
  PdfIconFile,
  PhotoIconFile
].map(src => ({ alt, className, ariaHidden }: IconProps) => {
  return (
    <Image src={src} aria-hidden={ariaHidden} className={className} alt={alt} />
  )
})

const iconForFile = (mimeType: string) => {
  if (mimeType.startsWith('image/')) {
    return PhotoIcon
  }
  if (mimeType === 'application/pdf') {
    return PdfIcon
  }
  return DocumentIcon
}

export { DocumentIcon, PdfIcon, PhotoIcon, iconForFile }
