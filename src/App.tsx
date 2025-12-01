import React, { useState, useEffect } from 'react';
import { Heart, Lock, Send, CheckCircle, Eye, EyeOff } from 'lucide-react';

const RomanticCRM = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [hasAccepted, setHasAccepted] = useState(false);
  const [comment, setComment] = useState('');
  const [acceptanceData, setAcceptanceData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const CLIENT_USERNAME = 'BCanteiro99';
  const CLIENT_PASSWORD = '#Qwerty123';
  const ADMIN_CODE = 'AMORIM2025';

  const EMAILJS_SERVICE_ID = 'service_hlqqsr8';
  const EMAILJS_TEMPLATE_ID = 'template_iqny1jm';
  const EMAILJS_PUBLIC_KEY = 'EGCBeUkfxeUD1ZJ8b';
  const EMAILJS_TEMPLATE_ID_CONFIRMATION = 'template_djc27cs';

  useEffect(() => {
    const saved = localStorage.getItem('contractAcceptance');
    if (saved) {
      const data = JSON.parse(saved);
      setAcceptanceData(data);
      setHasAccepted(true);
    }
  }, []);

  const handleLogin = () => {
    setLoginError('');
    if (username === ADMIN_CODE) {
      setIsAdmin(true);
      setIsLoggedIn(true);
      return;
    }
    if (username === CLIENT_USERNAME && password === CLIENT_PASSWORD) {
      setIsLoggedIn(true);
      setIsAdmin(false);
    } else {
      setLoginError('Credenciais invalidas. Este contrato e exclusivo.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  const handleAcceptContract = async () => {
    if (!comment.trim()) {
      alert('Por favor, deixa um comentario antes de aceitar!');
      return;
    }

    setIsSubmitting(true);
    const acceptanceTime = new Date().toLocaleString('pt-PT');
    const data = {
      accepted: true,
      comment: comment,
      timestamp: acceptanceTime,
      client: 'Beatriz Canteiro',
    };

    localStorage.setItem('contractAcceptance', JSON.stringify(data));
    setAcceptanceData(data);
    setHasAccepted(true);

    try {
      if (!window.emailjs) {
        const script = document.createElement('script');
        script.src =
          'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
        script.async = true;
        document.body.appendChild(script);
        await new Promise((resolve) => {
          script.onload = resolve;
        });
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
      }

      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_name: 'Amorim',
        from_name: 'Beatriz Canteiro',
        message: comment,
        timestamp: acceptanceTime,
        status: 'ACEITE',
      });

      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID_CONFIRMATION,
        {
          to_name: 'Beatriz',
          from_name: 'Departamento Juridico Amorim & Co.',
          timestamp: acceptanceTime,
        }
      );

      setSubmitSuccess(true);
    } catch (error) {
      console.error('Erro ao enviar email:', error);
      alert('Contrato aceite localmente!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setUsername('');
    setPassword('');
  };

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Painel Admin</h1>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                Sair
              </button>
            </div>
            {acceptanceData ? (
              <div className="space-y-6">
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
                  <h2 className="text-xl font-bold text-green-800 mb-2">
                    Contrato Aceite!
                  </h2>
                  <p className="text-gray-700">
                    <strong>Cliente:</strong> {acceptanceData.client}
                  </p>
                  <p className="text-gray-700">
                    <strong>Data:</strong> {acceptanceData.timestamp}
                  </p>
                </div>
                <div className="bg-white border-2 border-purple-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    Comentario da Cliente:
                  </h3>
                  <p className="text-gray-700 italic bg-purple-50 p-4 rounded border-l-4 border-purple-400">
                    "{acceptanceData.comment}"
                  </p>
                </div>
                <div className="text-center text-gray-600 text-sm mt-8">
                  <Heart className="inline-block w-4 h-4 text-red-500 mx-1" />
                  <p>Sucesso total, Chefe!</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  Ainda nao ha resposta da cliente.
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Os dados aparecerao aqui quando ela aceitar o contrato.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-purple-100 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <Lock className="w-16 h-16 mx-auto text-purple-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">
              Acesso Restrito
            </h1>
            <p className="text-gray-600 mt-2">Contrato Confidencial</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Digite o username"
              />
            </div>
            {username !== ADMIN_CODE && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-10"
                    placeholder="Digite a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            )}
            {loginError && (
              <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm">
                {loginError}
              </div>
            )}
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105"
            >
              Entrar
            </button>
          </div>
          <p className="text-center text-gray-500 text-xs mt-6">
            Este e um documento privado e confidencial.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Contrato de Prestacao de Servicos
                </h1>
                <p className="text-purple-100">
                  Afetivos & Operacionais - Versao Super Premium 24/7
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded"
              >
                Sair
              </button>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="border-b pb-4">
              <p className="text-gray-700">
                <strong>Cliente:</strong> Senhorita Beatriz Canteiro
              </p>
              <p className="text-gray-700">
                <strong>Prestador:</strong> Senhor Amorim
              </p>
              <p className="text-gray-500 text-sm mt-2">Oferecido pelo Chefe</p>
            </div>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 1 - Objeto do Contrato
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>
                  O Prestador compromete-se a fornecer acompanhamento
                  motivacional, sarcasmo moderado, provocacoes intelectuais e
                  disponibilidade emocional premium.
                </li>
                <li>
                  A Cliente compromete-se a usufruir destes servicos com
                  moderacao... ou conforme lhe aprouver.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 2 - Tarifario
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>
                  A Cliente encontra-se inscrita no plano{' '}
                  <span className="font-semibold text-purple-600">
                    Super Premium 24/7
                  </span>
                  , com:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>Prioridade maxima de resposta</li>
                    <li>Acesso ilimitado a suporte emocional</li>
                    <li>
                      Traducoes automaticas (Bia para Portugues quando
                      necessario)
                    </li>
                    <li>
                      Direito a assistencia em momentos de drama moderado e
                      entusiasmo excessivo
                    </li>
                  </ul>
                </li>
                <li className="italic">
                  Nota: Plano oferecido pelo Chefe. Valores a negociar quando a
                  Cliente menos esperar.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 3 - Obrigacoes da Cliente
              </h2>
              <p className="text-gray-700 mb-2">
                A Senhorita Canteiro compromete-se a:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <strong>a.</strong> Nao agradecer em excesso (o grafico de
                  tracos fica indomavel).
                </li>
                <li>
                  <strong>b.</strong> Nao pedir desculpa por existir - tal acto
                  e proibido por lei, bom senso e alem disso tambem esta na
                  Biblia em Fernando 25:17.
                </li>
                <li>
                  <strong>c.</strong> Informar o Prestador sobre conquistas
                  relevantes se assim o desejar.
                </li>
                <li>
                  <strong>d.</strong> Permitir ao Prestador o direito de
                  provocar, picar, motivar e brincar - dentro dos limites da
                  elegancia.
                </li>
                <li>
                  <strong>e.</strong> Aceitar pausas dramaticas quando
                  necessario, sem culpa excessiva.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 4 - Obrigacoes do Prestador
              </h2>
              <p className="text-gray-700 mb-2">
                O Senhor Amorim compromete-se a:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <strong>a.</strong> Oferecer doses regulares de motivacao e
                  confianca sempre que a Cliente subestimar a propria forca.
                </li>
                <li>
                  <strong>b.</strong> Responder a audios longos sem manifestar
                  sinais de sofrimento.
                </li>
                <li>
                  <strong>c.</strong> Nao sufocar, nao pressionar, mas
                  permanecer disponivel, subtil e elegantemente.
                </li>
                <li>
                  <strong>d.</strong> Providenciar esclarecimentos sobre tarifas
                  imaginarias sempre que solicitado.
                </li>
                <li>
                  <strong>e.</strong> Cumprir, no devido tempo, a Consequencia,
                  ja aprovada pela equipa de marketing e pendente apenas de
                  oportunidade logistica.
                </li>
                <li>
                  <strong>f.</strong> Fornecer consultoria estrategica para
                  decisoes importantes, mesmo quando nao solicitado.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 5 - Gestao de Expectativas vs. Realidade
              </h2>
              <p className="text-gray-700">
                O Prestador reserva-se o direito de ajustar as expectativas da
                Cliente para niveis mais realistas quando necessario, atraves de
                metodos que incluem (mas nao se limitam a): factos
                inconvenientes, logica implacavel e provocacao amigavel.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 6 - Actualizacoes de Software Emocional
              </h2>
              <p className="text-gray-700">
                A Cliente concorda em receber actualizacoes periodicas de
                software emocional, que podem incluir: novos niveis de
                autoconfianca, patches de seguranca contra autocritica
                excessiva, e upgrades gerais de bem-estar.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 7 - Actividades Recentes (Relatorio Interno)
              </h2>
              <p className="text-gray-700 italic">
                Vamos deixar de contabilizar as vezes que pede desculpa ou
                agradece; o departamento juridico ja decidiu o que quer fazer.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 8 - Account Notes (Notas Internas)
              </h2>
              <p className="text-gray-700 italic">
                E chata, mas e a melhor cliente do nosso servico.
              </p>
              <p className="text-gray-500 text-sm mt-1">
                (Nota em tom interno e divertido, nao e para uso juridico.)
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 9 - Direito ao Silencio Confortavel
              </h2>
              <p className="text-gray-700">
                Ambas as partes reconhecem que nem todo o silencio e
                desconfortavel. Por vezes, nao dizer nada tambem e uma forma de
                comunicacao valida e aceite por este contrato.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                Clausula 10 - Confidencialidade & Humor
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>
                  Todo o conteudo deste contrato tem caracter ficcional e
                  humoristico - destinado a fortalecer a dinamica pessoal entre
                  as partes.
                </li>
                <li>
                  Nao e um documento legal vinculativo. Caso a Cliente e o
                  Prestador queiram formalizar algo juridicamente, deverao
                  procurar aconselhamento legal apropriado.
                </li>
                <li>
                  Este contrato e renovavel automaticamente todos os dias,
                  exceto em caso de desistencia expressa por qualquer uma das
                  partes (improvavel, mas possivel).
                </li>
              </ol>
            </section>

            {!hasAccepted ? (
              <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg border-2 border-purple-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-purple-600" />
                  Aceitar Contrato
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deixa aqui o teu comentario ou mensagem:
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      rows="4"
                      placeholder="O que pensas sobre este contrato?"
                    />
                  </div>
                  <button
                    onClick={handleAcceptContract}
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      'A enviar...'
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Aceito os Termos & Enviar
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 bg-green-50 border-2 border-green-300 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-green-800 mb-2 flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-red-500" />
                  Contrato Aceite!
                </h2>
                <p className="text-gray-700">
                  O teu comentario foi guardado e enviado com sucesso.
                </p>
                {submitSuccess && (
                  <p className="text-green-600 text-sm mt-2">
                    Email de confirmacao enviado!
                  </p>
                )}
                <div className="mt-4 bg-white p-4 rounded border-l-4 border-green-500">
                  <p className="text-sm text-gray-600">
                    <strong>Data de aceitacao:</strong>{' '}
                    {acceptanceData?.timestamp}
                  </p>
                  <p className="text-gray-700 mt-2 italic">
                    "{acceptanceData?.comment}"
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gray-50 px-8 py-4 border-t text-center text-gray-500 text-sm">
            <p>
              2025 Amorim & Co. | Departamento Juridico de Assuntos Especiais
            </p>
            <p className="mt-1">
              Feito com <Heart className="inline w-4 h-4 text-red-500" /> e
              muito nerding
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RomanticCRM;
