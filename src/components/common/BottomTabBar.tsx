import { memo } from 'react'
import { View, TouchableOpacity } from 'react-native'
import { useNavActiveId } from '@/store/common/hook'
import { useTheme } from '@/store/theme/hook'
import { Icon } from '@/components/common/Icon'
import { NAV_MENUS } from '@/config/constant'
import type { InitState } from '@/store/common/state'
import { setNavActiveId } from '@/core/common'
import { scaleSizeH, scaleSizeW } from '@/utils/pixelRatio'
import { createStyle } from '@/utils/tools'
import Text from '@/components/common/Text'

type IdType = InitState['navActiveId']

const TAB_ICONS: Record<string, string> = {
  nav_search: 'search-2',
  nav_songlist: 'album',
  nav_top: 'leaderboard',
  nav_love: 'love',
}

const TAB_LABELS: Record<string, string> = {
  nav_search: '发现',
  nav_songlist: '歌单',
  nav_top: '排行',
  nav_love: '我的',
}

const TabItem = memo(({ id, isActive, onPress }: {
  id: IdType
  isActive: boolean
  onPress: (id: IdType) => void
}) => {
  const theme = useTheme()
  const iconName = TAB_ICONS[id] || 'home'
  const primaryColor = theme['c-primary']

  return (
    <TouchableOpacity
      style={styles.tabItem}
      onPress={() => onPress(id)}
      activeOpacity={0.6}
    >
      <View style={[
        styles.iconWrap,
        isActive ? { backgroundColor: 'rgba(255, 94, 72, 0.09)' } : null,
      ]}>
        <Icon
          name={iconName}
          size={24}
          color={isActive ? primaryColor : theme['c-350']}
        />
      </View>
      <Text
        size={10}
        style={[
          styles.label,
          { color: isActive ? primaryColor : theme['c-350'] },
          isActive ? styles.labelActive : null,
        ]}
      >
        {TAB_LABELS[id] || ''}
      </Text>
    </TouchableOpacity>
  )
})

const BottomTabBar = memo(() => {
  const activeId = useNavActiveId()
  const theme = useTheme()

  // 设置页时，保持上一个tab高亮
  const displayId = activeId === 'nav_setting' ? undefined : activeId

  const handlePress = (id: IdType) => {
    setNavActiveId(id)
  }

  return (
    <View style={[
      styles.container,
      { backgroundColor: theme['c-content-background'] }
    ]}>
      {NAV_MENUS.map(menu => (
        <TabItem
          key={menu.id}
          id={menu.id}
          isActive={displayId === menu.id}
          onPress={handlePress}
        />
      ))}
    </View>
  )
})

const styles = createStyle({
  container: {
    flexDirection: 'row',
    paddingBottom: scaleSizeH(6),
    paddingTop: scaleSizeH(6),
    borderTopWidth: 0.4,
    borderTopColor: 'rgba(0,0,0,0.04)',
    zIndex: 20,
    elevation: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: scaleSizeW(40),
    height: scaleSizeW(40),
    borderRadius: scaleSizeW(20),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  label: {
    fontWeight: '400',
  },
  labelActive: {
    fontWeight: '600',
  },
})

export default BottomTabBar
