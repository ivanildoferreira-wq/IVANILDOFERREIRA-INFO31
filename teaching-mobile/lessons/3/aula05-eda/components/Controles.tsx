import { Pressable, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
export function Botao({texto, acao, disabled = false}: {texto:string; acao:()=>void; disabled?:boolean}) {
  return <Pressable accessibilityRole="button" accessibilityState={{disabled}} disabled={disabled}
    onPress={acao} style={({pressed}) => [s.botao,(pressed || disabled) && {opacity:.65}]}><Text style={s.texto}>{texto}</Text></Pressable>;
}
export function Voltar({destino='/'}: {destino?:'/'|'/acoes'|'/indicadores'}) {
  const router=useRouter();
  return <Botao texto="← Voltar" acao={()=>router.canGoBack()?router.back():router.replace(destino)} />;
}
export const s=StyleSheet.create({
  tela:{flex:1,backgroundColor:'#f8fafc'},conteudo:{padding:20,gap:14,width:'100%',maxWidth:720,alignSelf:'center'},
  titulo:{fontSize:26,fontWeight:'700',color:'#166534'},texto:{fontSize:16,color:'#fff',fontWeight:'600'},
  botao:{backgroundColor:'#166534',minHeight:48,padding:14,borderRadius:8,justifyContent:'center'},
  cartao:{backgroundColor:'#fff',padding:16,borderRadius:8,gap:8},
  input:{borderWidth:1,borderColor:'#64748b',padding:12,backgroundColor:'#fff',borderRadius:8,fontSize:16},erro:{color:'#b91c1c'}
});
