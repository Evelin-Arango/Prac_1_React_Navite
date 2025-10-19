import { ScrollView, View, Text, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView>
        {/* Header */}
        <View className="bg-blue-600 h-40 items-center justify-end pb-16">
          <Text className="text-white text-2xl font-bold">Mi Perfil</Text>
        </View>

                {/* Avatar */}
                <View className="items-center -mt-12">
                  <View style={{ width: 96, height: 96, borderRadius: 48, overflow: 'hidden', borderWidth: 3, borderColor: '#ffffff' }}>
                    <Image
                      source={require('./assets/images/Yo.png.jpeg')}
                      style={{ width: '100%', height: '100%' }}
                      accessibilityLabel="Avatar de Evelin"
                      resizeMode="cover"
                    />
                  </View>
                </View>

        {/* Nombre */}
        <View className="items-center mt-4 px-5">
          <Text className="text-3xl font-bold text-gray-900 text-center">
            Evelin Arango Ramirez
          </Text>
          <Text className="text-lg text-gray-600 mt-1 text-center">
            Cursando tecnologo  en Programación de Software
          </Text>
        </View>

        {/* Info de contacto */}
        <View className="mx-5 mt-6 bg-gray-50 rounded-xl p-5">
          <View className="flex-row items-center mb-4">
            <Text className="text-2xl mr-3">✉️</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Email</Text>
              <Text className="text-base text-gray-900 font-medium">
                evelynarango1220@gmail.com
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mb-4">
            <Text className="text-2xl mr-3">📱</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Teléfono</Text>
              <Text className="text-base text-gray-900 font-medium">
                +57 314 567 8901
              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            <Text className="text-2xl mr-3">📌</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Ubicación</Text>
              <Text className="text-base text-gray-900 font-medium">
                Cl 14 # 2-67 sur
              </Text>
            </View>
          </View>
        </View>

        {/* Sobre mí */}
         <Text className="text-2xl mr-3">👤</Text>
        <View className="mx-5 mt-6 mb-10 bg-white rounded-xl p-5 border border-gray-200">
          <Text className="text-xl font-bold text-gray-900 mb-3">Sobre Mí</Text>
          <Text className="text-base text-gray-600 leading-6">
            En proceso tecnólogo en análisis y desarrollo de software. Soy una persona muy sincera,amorsa,y familiar, soy muy sociable, y respetuosa. Me gusta aprender cosas nuevas y enfrentarme a nuevos retos que me ayuden a crecer tanto personal como profesionalmente.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
