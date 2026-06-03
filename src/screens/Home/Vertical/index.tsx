import { View } from 'react-native'
import Content from './Content'
import PlayerBar from '@/components/player/PlayerBar'
import BottomTabBar from '@/components/common/BottomTabBar'

export default () => {
  return (
    <View style={{ flex: 1 }}>
      <Content />
      <PlayerBar isHome />
      <BottomTabBar />
    </View>
  )
}
