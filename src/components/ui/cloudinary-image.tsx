"use client";

import Image, { type ImageProps } from "next/image";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";

export function CloudinaryImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={cloudinaryImageLoader} alt={props.alt} />;
}
