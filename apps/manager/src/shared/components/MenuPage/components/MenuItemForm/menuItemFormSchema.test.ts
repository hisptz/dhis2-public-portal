import { AppIconFile, MenuItemType } from '@packages/shared/schemas'
import { expect, it } from 'vitest'
import { menuItemFormSchema, storedMenuIcon } from './menuItemFormSchema'

const item = {
    type: MenuItemType.MODULE,
    label: 'Reports',
    moduleId: 'updated-module',
    path: 'reports',
    sortOrder: 1,
    icon: 'stored-icon',
}

it('allows editing a module without uploading the saved menu icon again', () => {
    const iconFile = storedMenuIcon({
        id: item.icon,
        displayName: '[public-portal] reports.svg',
    })
    const parsed = menuItemFormSchema.parse({ ...item, iconFile })
    expect(parsed.iconFile?.id).toBe(item.icon)
    expect(parsed.iconFile?.name).toBe('reports.svg')
    expect(parsed.iconFile?.size).toBe(0)
})

it('still rejects a new PNG menu icon', () => {
    const iconFile = new AppIconFile(['png'], 'reports.png', {
        type: 'image/png',
    })
    expect(menuItemFormSchema.safeParse({ ...item, iconFile }).success).toBe(
        false
    )
})
