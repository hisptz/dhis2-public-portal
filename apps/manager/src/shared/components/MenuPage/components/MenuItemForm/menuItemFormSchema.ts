import { AppIconFile, menuItemSchema } from '@packages/shared/schemas'
import i18n from '@dhis2/d2-i18n'
import { z } from 'zod'

const svgType = 'image/svg+xml'

export const menuItemFormSchema = menuItemSchema.and(
    z.object({
        iconFile: z
            .instanceof(AppIconFile)
            .refine((file) => file.type === svgType, {
                message: i18n.t(
                    'Invalid icon file. Only SVG icons are supported.'
                ),
            })
            .optional(),
    })
)
export type MenuItemFormValues = z.infer<typeof menuItemFormSchema>

export function storedMenuIcon(icon: { displayName: string; id: string }) {
    const name = icon.displayName.replace('[public-portal] ', '')
    return new AppIconFile([], name, { type: svgType }).setId(icon.id)
}
