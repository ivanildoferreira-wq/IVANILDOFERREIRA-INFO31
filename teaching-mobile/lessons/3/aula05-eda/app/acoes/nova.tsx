import { useRef, useState } from 'react';
import { ScrollView, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAcoes, validarAcao } from '../../src/acoes';
import { Botao, Voltar, s } from '../../components/Controles';
export default function NovaAcao(){
  const router=useRouter();const {adicionar}=useAcoes();const [titulo,setTitulo]=useState('');const [descricao,setDescricao]=useState('');
  const [erroTitulo,setErroTitulo]=useState('');const [erroDescricao,setErroDescricao]=useState('');
  const [salvando,setSalvando]=useState(false);const trava=useRef(false);
  function salvar(){
    if(trava.current)return;
    const r=validarAcao(titulo,descricao);setErroTitulo(r.erroTitulo);setErroDescricao(r.erroDescricao);
    if(r.erroTitulo||r.erroDescricao)return;
    trava.current=true;setSalvando(true);
    const item=adicionar(r.dados.titulo,r.dados.descricao);router.replace({pathname:'/acoes/[id]',params:{id:item.id}});
  }
  return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo} keyboardShouldPersistTaps="handled">
    <Voltar destino="/acoes"/><Text style={s.titulo}>Nova ação de apoio</Text>
    <Text>Título (mínimo 3 caracteres)</Text><TextInput accessibilityLabel="Título" style={s.input} value={titulo} onChangeText={v=>{setTitulo(v);setErroTitulo('');}}/>
    {!!erroTitulo&&<Text accessibilityRole="alert" style={s.erro}>{erroTitulo}</Text>}
    <Text>Descrição (mínimo 10 caracteres)</Text><TextInput accessibilityLabel="Descrição" multiline style={[s.input,{minHeight:100}]} value={descricao} onChangeText={v=>{setDescricao(v);setErroDescricao('');}}/>
    {!!erroDescricao&&<Text accessibilityRole="alert" style={s.erro}>{erroDescricao}</Text>}
    <Botao texto={salvando?'Registrando…':'Registrar ação'} acao={salvar} disabled={salvando}/>
  </ScrollView></SafeAreaView>;
}
