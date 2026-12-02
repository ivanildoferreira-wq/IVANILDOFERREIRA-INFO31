import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Voltar } from '../../components/Controles';
import PainelAula07 from '../../src/aula07/PainelAula07';
import { INDICADORES } from '../../src/aula07/dados';
export default function Indicadores(){
 const router=useRouter();return <SafeAreaView style={{flex:1}}><Voltar/><PainelAula07 dados={INDICADORES} trilha="eda" aoAbrir={id=>router.push({pathname:'/indicadores/[id]',params:{id:String(id)}})}/></SafeAreaView>;
}
