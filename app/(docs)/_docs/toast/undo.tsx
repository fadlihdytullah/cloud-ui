"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastUndo() {
  const archive = () => {
    const id = toast.add({
      title: "Project archived",
      description: "harbor-storefront stops serving traffic.",
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id)
          toast.add({ title: "Project restored", type: "success" })
        },
      },
    })
  }

  return (
    <Button variant="outline" onClick={archive}>
      Archive project
    </Button>
  )
}
