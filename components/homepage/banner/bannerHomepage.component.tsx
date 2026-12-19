export function BannerHomepage() {
  return (
    <picture
      className="
      mx-auto mt-2 mb-1 block
      w-[95%] md:w-[85%] lg:w-[75%] 
      max-w-[1100px]
      shadow-2xl
    "
    >
      <source
        media="(min-width: 768px)"
        srcSet="/assets/watermarked_img_9933045732464272164.jpg"
      />

      <img
        src="/assets/bannermobile.png"
        alt="Banner promocional"
        className="block h-auto w-full"
      />
    </picture>
  )
}
