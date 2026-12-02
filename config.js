/* =====================================================================
   A Rotativa · configuração.

   Datas: reaberto em 01/12 para a segunda chamada; o envio de textos
   fecha na virada de domingo, 06/12, para segunda (meia-noite, horário de Brasília). Depois disso as questões
   de escolha continuam abertas para treino até a prova; para fechar o
   jogo inteiro no prazo, troque fecharTudoNoPrazo para true.

   appsScript: endereço do app da Web do Apps Script (termina em
   /exec). É a única linha que precisa ser preenchida: por ela o jogo
   recebe o endereço do formulário das respostas e os casos novos da
   pasta "A Rotativa · notícias" no Drive (cada arquivo .json posto lá
   vira caso no jogo, sem mexer no GitHub).

   envio: opcional. Se preenchido com o bloco que a função criarTudo()
   imprime, o jogo usa este bloco e dispensa o canal para o envio.
   Sem nenhum dos dois, as respostas ficam guardadas na fila do
   navegador até o canal responder.
   ===================================================================== */
var CONFIG = {
  emailProfessor: "artur.araujo@puc-campinas.edu.br",
  dataProva: "07/12",
  fimEnvio: "2026-12-06T23:59:59-03:00",
  fimTexto: "domingo, 06/12, às 23h59",
  fimCurto: "domingo, 06/12, 23h59",
  fecharTudoNoPrazo: false,
  cadernosParaParecer: 6,
  /* Frase que explica a correção ao aluno (capa e "Minhas respostas"). */
  correcao: "O professor lê e devolve um comentário. Na correção, usa IA em parte e supervisiona cada devolutiva.",
  appsScript: "https://script.google.com/macros/s/AKfycbwd5FuJiDixMkNCC-_jqRlwoIrMaoI4DRPsxuyOz5f43s5BKP4lLHGY3YmNqXR2KxyM/exec",
  envio: {
    acao: "",
    campos: { email: "", nome: "", tipo: "", caderno: "", pergunta: "", resposta: "", dados: "" }
  }
};
