# Migration Guide: @mindmetric/ui v1 → v2

Руководство по обновлению дизайн-системы и дизайн-токенов **MindMetric** с версии `1.x` на `2.0.0`.

> Версия `2.0.0` закрепляет унифицированные имена токенов из Figma, полную совместимость с **WCAG 2.2 AA** и устранение несогласованных пропсов из прототипной версии `1.x`.

---

## Краткий обзор Breaking Changes

1. **Токены цветов (WCAG 2.2 AA):** скорректированы оттенки контраста (`≥ 4.5:1`) и стандартизовано именование CSS-переменных (`--color-primary-base` → `--color-brand-primary`).
2. **`<Button />`:** вариант `ctaHero` переименован в `cta`; `iconOnly` теперь требует `aria-label` на уровне TypeScript.
3. **`<TestCard />`:** проп `layout="compact"` переименован в `layout="related"`; навигация переведена с `onStartTest` на `href` (нативная ссылка `<a>` вместо `<button>`).
4. **`<Modal />`:** проп `intent="confirm-danger"` разделён на семантические `roleType="alertdialog" | "dialog"` и `tone="danger" | "default"`.
5. **`<LikertScale />`:** глобальный перехват клавиш `1–7` заменён на безопасный `shortcutScope="focused" | "off"` (требование `WCAG 2.1.4`).

---

## 1. Обновление дизайн-токенов (CSS и Tailwind)

В `v2.0.0` удалена привязка к первичным именам из Figma-прототипа и усилен контраст акцентных цветов и плейсхолдеров.

### До (`v1.x`)

```css
.cta-button {
  background-color: var(--color-accent-cta); /* #dd6b20 — контраст 3.4:1 */
  color: var(--color-text-inverse);
}

.card-badge {
  background-color: var(--color-primary-light);
  color: var(--color-primary-base); /* #2c7a7b */
}

.hint-text {
  color: var(--color-text-muted); /* #718096 */
}
```

### После (`v2.0.0`)

```css
.cta-button {
  background-color: var(--color-brand-cta); /* #b3470b — контраст 5.5:1 (AA) */
  color: var(--color-text-inverse);
}

.card-badge {
  background-color: var(--color-brand-mint-tint);
  color: var(--color-brand-primary); /* #1e6f6b — контраст 5.9:1 (AA) */
}

.hint-text {
  color: var(--color-text-muted); /* #5e6d7e — контраст 5.3:1 (AA) */
}
```

---

## 2. Компонент `<Button />`

Переименован вариант `ctaHero` → `cta`, добавлена проверка `aria-label` для кнопок без текста.

### До (`v1.x`)

```tsx
<Button variant="ctaHero" size="lg">
  Начать экспресс-чекап (4 мин)
</Button>

<Button variant="ghost" size="sm">
  <PauseIcon />
</Button>
```

### После (`v2.0.0`)

```tsx
<Button variant="cta" size="lg">
  Начать экспресс-чекап (4 мин)
</Button>

{/* iconOnly=true теперь требует обязательный aria-label */}
<Button variant="ghost" size="sm" iconOnly aria-label="Поставить дыхание на паузу">
  <PauseIcon aria-hidden="true" />
</Button>
```

---

## 3. Компонент `<TestCard />`

Для соответствия семантике навигации переход на страницу методики переведён на `href`, а вариант `compact` переименован в `related` (блок «С этим опросником часто проходят»).

### До (`v1.x`)

```tsx
<TestCard
  layout="compact"
  title="Шкала тревожности GAD-7"
  category="Тревожность"
  durationMinutes={3}
  description="7 вопросов о тревожных переживаниях."
  onStartTest={() => router.push('/tests/gad-7')}
/>
```

### После (`v2.0.0`)

```tsx
<TestCard
  layout="related"
  title="Шкала тревожности GAD-7"
  category="Тревожность"
  durationMinutes={3}
  description="7 вопросов о тревожных переживаниях."
  href="/tests/gad-7"
  isEmpty={false}
/>
```

---

## 4. Компонент `<Modal />`

Для чёткого разделения обычных диалогов и критичных подтверждений («Прервать тестирование?») введены отдельные пропсы `roleType` и `tone`.

### До (`v1.x`)

```tsx
<Modal
  open={isOpen}
  intent="confirm-danger"
  title="Прервать тестирование?"
  description="Ответы не сохранятся. Вы уверены?"
  onClose={handleClose}
  onConfirm={handleAbort}
/>
```

### После (`v2.0.0`)

```tsx
<Modal
  open={isOpen}
  roleType="alertdialog"
  tone="danger"
  initialFocus="cancel"
  title="Прервать тестирование?"
  description="Ответы не сохранятся. Вы уверены?"
  onClose={handleClose}
  onConfirm={handleAbort}
/>
```

---

## 5. Компонент `<LikertScale />`

Для соблюдения критерия **WCAG 2.1.4 (Character Key Shortcuts)** булевый проп `enableNumberShortcuts` заменён на явную политику области действия.

### До (`v1.x`)

```tsx
<LikertScale
  legend="Я чувствую себя эмоционально опустошённым"
  options={options7}
  selectedValue={answer}
  enableNumberShortcuts={true}
  onSelect={setAnswer}
/>
```

### После (`v2.0.0`)

```tsx
<LikertScale
  legend="Я чувствую себя эмоционально опустошённым"
  options={options7}
  selectedValue={answer}
  shortcutScope="focused" // клавиши 1–7 срабатывают только при фокусе внутри шкалы
  onSelect={setAnswer}
/>
```

---

## Чек-лист миграции проекта

1. Установить пакет токенов и UI версии `2.0.0`:
   ```bash
   npm install @mindmetric/ui@^2.0.0
   ```
2. Обновить файл токенов: `npm run tokens:build`.
3. Найти и заменить устаревшие классы/токены:
   * `variant="ctaHero"` → `variant="cta"`
   * `layout="compact"` → `layout="related"`
   * `intent="confirm-danger"` → `roleType="alertdialog" tone="danger"`
   * `enableNumberShortcuts` → `shortcutScope="focused"`
   * `--color-primary-base` → `--color-brand-primary`
4. Запустить проверку типов (`npx tsc --noEmit`), Storybook (`npm run build-storybook`) и визуальный регрессионный тест (`npx chromatic`).