import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { useAcoes } from '../../src/acoes';
import { Voltar, s } from '../../components/Controles';
export default function DetalheAcao(){
  const {id}=useLocalSearchParams<{id:string}>();const {acoes}=useAcoes();const item=acoes.find(a=>String(a.id)===id);
  return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo}><Voltar destino="/acoes"/>
    <Text style={s.titulo}>{item?.titulo??'Ação não encontrada'}</Text><Text>{item?.descricao??'Volte à lista para escolher um registro existente.'}</Text>
  </ScrollView></SafeAreaView>;
}
