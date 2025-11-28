let nome, ano_nascimento, ano_atual, idade;
nome= prompt('Digite seu nome:');
ano_nascimento= prompt('Agora digite o ano em que você nasceu:');
ano_atual= 2025;
idade= ano_atual - ano_nascimento

//chama-se concatenação ou interpolação quando se junta diversos elementos em uma frase
alert(`Olá, seu nome é ${nome} e você tem ${idade} anos`)