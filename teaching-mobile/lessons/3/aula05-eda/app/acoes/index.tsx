import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAcoes } from '../../src/acoes';
import { Botao, Voltar, s } from '../../components/Controles';
export default function ListaAcoes(){
  const router=useRouter();const {acoes}=useAcoes();
  return <SafeAreaView style={s.tela}><FlatList data={acoes} keyExtractor={item=>item.id} contentContainerStyle={s.conteudo}
    ListHeaderComponent={<View style={{gap:12}}><Voltar/><Text style={s.titulo}>Ações de apoio</Text><Text>Registros fictícios desta sessão.</Text>
    <Botao texto="Nova ação" acao={()=>router.push('/acoes/nova')}/></View>}
    renderItem={({item})=><View style={s.cartao}><Text>{item.titulo}</Text><Text>{item.descricao}</Text>
    <Botao texto={'Abrir '+item.titulo} acao={()=>router.push({pathname:'/acoes/[id]',params:{id:item.id}})}/></View>}/></SafeAreaView>;
}
