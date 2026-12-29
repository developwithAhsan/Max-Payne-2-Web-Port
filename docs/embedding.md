# Embed the MaxPayne2.net player

[Hosted player](https://maxpayne2.net/embed) · [Working example source](../web/embed.html) · [Player guide](https://maxpayne2.net/guide/#embed-setup)

The hosted player uses WebAssembly threads. An ordinary iframe on a page without cross-origin isolation cannot provide the shared memory that the player needs. In that case use the direct link below. Visitors can play in a separate tab without leaving your article.

```html
<a href="https://maxpayne2.net/embed" target="_blank" rel="noopener">
  Open Max Payne 2 in a new tab
</a>
```

## Inline player

Use this on a compatible HTTPS page where you have permission to display the player. Test on a dedicated page first. These response headers can affect third-party scripts, media, frames and popup flows.

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Check that the parent permits the player origin in its frame policy and delegates cross-origin isolation to the frame. A restrictive parent Permissions Policy can prevent delegation. The iframe attribute alone cannot make a non-isolated page isolated.

```html
<iframe src="https://maxpayne2.net/embed"
        title="Max Payne 2 on MaxPayne2.net"
        loading="lazy"
        allow="cross-origin-isolated; fullscreen; gamepad; autoplay"
        allowfullscreen
        style="display:block;width:100%;aspect-ratio:16/9;min-height:320px;border:0;background:#090a0c"></iframe>
```

For a page that conditionally creates the iframe and always keeps a direct link available, use [the demo](../web/embed.html). GitHub's file viewer displays the source. Serve the demo on a compatible host to run it.

## Check before publishing

1. In a secure context, inspect `window.crossOriginIsolated` on the parent and in the frame. If either is false, check response headers, ancestor frames and permissions.
2. Leave enough space for landscape play. On a phone, rotate before checking the controls.
3. Test fullscreen and keyboard focus. Confirm that visitors can leave fullscreen and return to the surrounding page.
4. Check [browser requirements](https://maxpayne2.net/guide/#devices) if loading pauses. Do not clear site storage as a first step. Embedded saves can be partitioned by the host site.
5. Review [privacy information](https://maxpayne2.net/privacy-policy/) and the [terms](https://maxpayne2.net/terms-of-service/). Loading a third-party frame can initiate network requests, including advertising requests.
