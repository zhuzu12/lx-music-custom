import { View } from 'react-native'
import Header from './Header'
import Main from './Main'
import Setting from '../Views/Setting'
import { useNavActiveId } from '@/store/common/hook'

const Content = () => {
  const id = useNavActiveId()
  const isSetting = id === 'nav_setting'

  return (
    <>
      <Header />
      <View style={{ flex: 1 }}>
        {isSetting ? <Setting /> : <Main />}
      </View>
    </>
  )
}

export default Content
