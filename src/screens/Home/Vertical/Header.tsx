import { View, TouchableOpacity } from 'react-native'
import { useTheme } from '@/store/theme/hook'
import { useNavActiveId, useStatusbarHeight } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { createStyle } from '@/utils/tools'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import StatusBar from '@/components/common/StatusBar'
import { scaleSizeH } from '@/utils/pixelRatio'
import { HEADER_HEIGHT } from '@/config/constant'
import { type InitState as CommonState } from '@/store/common/state'
import { setNavActiveId } from '@/core/common'
import commonState from '@/store/common/state'
import SearchTypeSelector from '@/screens/Home/Views/Search/SearchTypeSelector'

const headerComponents: Partial<Record<CommonState['navActiveId'], React.ReactNode>> = {
  nav_search: <SearchTypeSelector />,
}

const Header = () => {
  const theme = useTheme()
  const id = useNavActiveId()
  const t = useI18n()
  const statusBarHeight = useStatusbarHeight()

  const isSetting = id === 'nav_setting'

  const handleBack = () => {
    setNavActiveId(commonState.lastNavActiveId)
  }

  return (
    <>
      <StatusBar />
      <View style={{
        ...styles.container,
        height: scaleSizeH(HEADER_HEIGHT) + statusBarHeight,
        paddingTop: statusBarHeight,
      }}>
        {isSetting ? (
          <TouchableOpacity style={styles.left} onPress={handleBack}>
            <Icon color={theme['c-font']} name="chevron-left" size={24} />
            <Text style={styles.title} size={18}>{t(id)}</Text>
          </TouchableOpacity>
        ) : (
          <>
            <View style={styles.left}>
              <Text style={styles.title} size={18}>{t(id)}</Text>
            </View>
            {headerComponents[id] ?? null}
            <TouchableOpacity style={styles.btn} onPress={() => setNavActiveId('nav_setting')}>
              <Icon color={theme['c-font']} name="setting" size={20} />
            </TouchableOpacity>
          </>
        )}
      </View>
    </>
  )
}


const styles = createStyle({
  container: {
    paddingRight: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    elevation: 20,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: 8,
    alignItems: 'center',
    height: '100%',
  },
  btn: {
    width: HEADER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
  },
})

export default Header
