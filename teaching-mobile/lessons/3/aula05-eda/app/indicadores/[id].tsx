import { Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { INDICADORES } from '../../src/aula07/dados';
import { Voltar,s } from '../../components/Controles';
export default function DetalheIndicador(){
 const {id}=useLocalSearchParams<{id:string}>();const item=INDICADORES.find(i=>String(i.id)===id);
 return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo}><Voltar destino="/indicadores"/><Text style={s.titulo}>{item?.titulo??'Indicador não encontrado'}</Text>
 {item&&<><Text>{item.descricao}</Text><Text>{item.periodo} · {item.valor} {item.unidade}</Text><Text>Situação: {item.categoria==='atencao'?'Em atenção':'Adequado'}</Text></>}
 </ScrollView></SafeAreaView>;
}
