# react-webstatus

A full-height React story viewer that plays a sequence of images with timed progress bars. Viewers can pause, resume, step through images, and share the page. Playback loops after the last image.

## Installation

Use React 18 or 19 with an ESM bundler that supports CSS imports.

```sh
npm install react-webstatus
```

## Quick start

Import the stylesheet once. It provides the layout and the progress animation that advances each story.

```jsx
import WebStatus from 'react-webstatus'
import 'react-webstatus/style.css'

const stories = [
  { img: '/photos/morning.jpg', title: 'Morning', subtitle: 'Sunrise at the lake' },
  { img: '/photos/evening.jpg', title: 'Evening', subtitle: 'Back at camp' },
  { img: '/photos/night.jpg' },
]

export default function Stories() {
  return <WebStatus imgs={stories} interval={3000} />
}
```

Replace the sample paths with your image URLs. Each object requires an `img` string. The optional `title` and `subtitle` appear at the bottom of the current image. Omit both to hide the text and its gradient.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `imgs` | `Array<{ img: string, title?: string, subtitle?: string }>` | Required | Stories in playback order. An empty array renders nothing. |
| `interval` | `number` | `3000` | Duration per story in milliseconds. Use a positive number. |
| `useImageAsBackground` | `boolean` | `true` | Uses the active image as a blurred backdrop. Set to `false` to customize the backdrop. |
| `backgroundColor` | `string` | Unset | CSS color for the custom backdrop. |
| `backgroundImage` | `string` | Unset | Image URL for the custom backdrop. |
| `titleClass` | `string` | Unset | CSS class names for the title (`h1`). |
| `titleStyle` | `React.CSSProperties` | Unset | Inline styles for the title. |
| `subTitleClass` | `string` | Unset | CSS class names for the subtitle (`p`). |
| `subTitleStyle` | `React.CSSProperties` | Unset | Inline styles for the subtitle. |
| `onShare` | `(img: string, index: number) => void` | Native sharing | Replaces the default share action. Receives the current image URL and its zero-based index. |

## Customize the caption and background

The default title is 22px bold and the subtitle is 14px. Use CSS classes, inline styles, or both. The story field is spelled `subtitle`, while the style props use a capital T in `subTitleClass` and `subTitleStyle`.

```jsx
<WebStatus
  imgs={stories}
  useImageAsBackground={false}
  backgroundColor="#151822"
  titleClass="story-title"
  titleStyle={{ fontSize: 26 }}
  subTitleClass="story-subtitle"
  subTitleStyle={{ color: '#e0e7ff' }}
/>
```

```css
.story-title {
  letter-spacing: -0.02em;
}

.story-subtitle {
  line-height: 1.6;
}
```

For a fixed background image, add `backgroundImage="/photos/backdrop.jpg"` and keep `useImageAsBackground={false}`.

## Sharing

By default, Share opens the device's native share sheet with the current **page URL** and the active story title. If the story has no title, the viewer uses the document title. The viewer does not add a story index to the URL.

If native sharing is unavailable or fails, a prompt lets the viewer copy the page link. Cancelling the share sheet dismisses it without opening the prompt.

To offer a direct link to the current image, supply a custom handler.

```jsx
<WebStatus
  imgs={stories}
  onShare={(img, index) => {
    const url = new URL(img, window.location.href).href
    window.prompt(`Copy image ${index + 1} link`, url)
  }}
/>
```
