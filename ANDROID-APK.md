# Gaita Bem-te-vi para Android

O projeto web continua sendo publicado normalmente no GitHub Pages. Este fluxo adicional empacota os mesmos arquivos em um aplicativo Android usando Capacitor.

## Gerar o APK

1. Abra a aba **Actions** do repositório.
2. Selecione **Gerar APK Android**.
3. Toque em **Run workflow** e confirme em **Run workflow**.
4. Aguarde o trabalho terminar com o indicador verde.
5. Abra a execução concluída e baixe o artefato **gaita-bem-te-vi-apk**.
6. Extraia o ZIP e instale o arquivo `app-debug.apk` no Android.

Também é iniciada uma compilação automaticamente quando arquivos principais do aplicativo são alterados.

## Microfone

O aplicativo declara as permissões Android de gravação de áudio e ajuste de áudio. O Capacitor solicita a autorização de microfone quando o afinador acessa o microfone. O Android só libera o recurso depois da confirmação do usuário.

## Observações

- O APK de depuração é destinado à instalação e aos testes diretos, não à publicação na Play Store.
- O progresso e as calibrações continuam armazenados localmente no aparelho.
- O app mantém a versão web e seus recursos offline; fontes externas podem exigir internet.
- Para publicar na Play Store será necessário configurar uma chave de assinatura própria e gerar um Android App Bundle (AAB).
