import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import Setting from '../Views/Setting'
import commonState, { type InitState as CommonState } from '@/store/common/state'
import { useTheme } from '@/store/theme/hook'

const SettingOverlay = () => {
  const [visible, setVisible] = useState(commonState.navActiveId == 'nav_setting')
  const theme = useTheme()

  useEffect(() => {
    const handleNavIdUpdate = (id: CommonState['navActiveId']) => {
      if (id == 'nav_setting') {
        requestAnimationFrame(() => { setVisible(true) })
      } else {
        setVisible(false)
      }
    }
    global.state_event.on('navActiveIdUpdated', handleNavIdUpdate)
    return () => {
      global.state_event.off('navActiveIdUpdated', handleNavIdUpdate)
    }
  }, [])

  if (!visible) return null

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="auto">
      <View style={[StyleSheet.absoluteFill, { backgroundColor: theme['c-content-background'], zIndex: 30, elevation: 30 }]}>
        <Setting />
      </View>
    </View>
  )
}

export default SettingOverlay
