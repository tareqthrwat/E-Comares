import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

export default function ProductImages({ product }) {
  const images = [product.image, product.image, product.image]

  return (
    <div className="glass-panel overflow-hidden p-4">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        className="rounded-[1.75rem] bg-[#f4efe5] dark:bg-zinc-800"
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${product.id}-${index}`}>
            <div className="flex h-[32rem] items-center justify-center p-10">
              <img
                src={image}
                alt={`${product.title} view ${index + 1}`}
                className="h-full w-full object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
