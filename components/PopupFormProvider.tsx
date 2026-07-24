"use client"

import { useRef } from "react"
import { PopupForm } from "@/components/PopupForm"
import type { PopupFormRef } from "@/components/PopupForm"

export default function PopupFormProvider() {
  const popupRef = useRef<PopupFormRef>(null)
  return <PopupForm ref={popupRef} />
}