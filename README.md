<div align="center">

# Distinct UI

**Придумывает выразительные идеи для интерфейсов и превращает их в работающий продукт.**

[Установить](#установка) · [Посмотреть демо](#демо) · [Как пользоваться](#как-пользоваться) · [English](README.en.md)

[![Последний релиз](https://img.shields.io/github/v/release/amurapan/distinct-ui?label=release&color=4d55d9)](https://github.com/amurapan/distinct-ui/releases/latest)
[![Открыть демо](https://img.shields.io/badge/demo-Vercel-black?logo=vercel)](https://distinct-ui.vercel.app/)
[![Codex](https://img.shields.io/badge/Codex-supported-111111?logo=openai&logoColor=white)](https://developers.openai.com/codex/skills/)
[![Claude Code](https://img.shields.io/badge/Claude_Code-supported-d97757?logo=claude&logoColor=white)](https://code.claude.com/docs/en/skills)

</div>

## Демо

<table>
<tr>
<td width="50%" valign="top">
<a href="https://distinct-ui.vercel.app/sdvig/"><img src="previews/sdvig.jpg" alt="Открытка Сдвиг: снежный барс над Алматы в двух печатных цветах" width="100%"></a>
<h3><a href="https://distinct-ui.vercel.app/sdvig/">Сдвиг · мастерская ризографии</a></h3>
<p>Сдвинь слой краски, выбери цвет, переверни открытку и напиши послание. Готовую открытку можно сохранить в печатном PDF.</p>
</td>
<td width="50%" valign="top">
<a href="https://distinct-ui.vercel.app/sound/"><img src="previews/sound.jpg" alt="Кабинка канатной дороги движется над горами вместе с аудиозаписью" width="100%"></a>
<h3><a href="https://distinct-ui.vercel.app/sound/">Три звука Алматы · портфолио</a></h3>
<p>Запусти трек: кабинка движется по канатной дороге вместе с музыкой. У каждой записи свой нарисованный пейзаж.</p>
</td>
</tr>
</table>

## Установка

Установи скилл для Codex и Claude Code одной командой из папки проекта:

```sh
npx skills add amurapan/distinct-ui --skill distinct-ui --agent codex claude-code
```

Чтобы установить только для одного агента, оставь его название после `--agent`. Нужные файлы появятся в проекте, демо устанавливать не нужно.

<details>
<summary>Установить вручную</summary>

Скопируй папку [`skills/distinct-ui`](skills/distinct-ui) целиком в нужное место:

- Codex — `.agents/skills/distinct-ui/`
- Claude Code — `.claude/skills/distinct-ui/`

</details>

## Как пользоваться

В Codex вызови `$distinct-ui`. В Claude Code — `/distinct-ui`.

Например, можно попросить разработать сайт с нуля:

> Сделай сайт мастерской, которая чинит плёночные камеры. Нужно показать фото ремонта до и после и помочь посетителю записаться. Придумай несколько разных идей, выбери одну и реализуй.

Или сначала попросить только идеи:

> Предложи три концепции для моего портфолио. Опиши, что я увижу первым и что смогу сделать. Пока без кода.

Для каждой новой задачи скилл сначала изучает её ограничения, затем придумывает несколько разных направлений, выбирает подходящее и делает интерфейс. Где возможно, он запускает его в браузере и проверяет ключевое действие.

### Подстройка под свой вкус

Покажи агенту примеры, которые тебе нравятся, и объясни почему. Для своих следующих проектов можешь сохранить предпочтения в `UI-PREFERENCES.md` в корне проекта. Например: «В расписании сразу показывай, когда свободны оба человека. В афише концерта сначала передай атмосферу площадки».

## О проекте

Обе демонстрации вымышлены. В открытке использована созданная ИИ иллюстрация. Портфолио саунд-дизайнера собрано в отдельном контексте; музыка сгенерирована для примера. Результаты работы скилла зависят от задания и доступных инструментов.

Исходники демо находятся в [`demos/`](demos/). Для локального просмотра запусти `npx serve demos` и открой `/sdvig/` или `/sound/`. Локальному серверу нужно поддерживать перемотку аудио через HTTP Range.

**Лицензия репозитория ещё не выбрана.** Шрифты Caveat, Onest и Unbounded поставляются со своими лицензиями в [`demos/sdvig/fonts/`](demos/sdvig/fonts/).
