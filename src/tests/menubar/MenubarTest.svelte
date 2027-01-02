<script lang="ts">
	import { createMenubar, melt } from '$lib/index.js';
	const {
		elements: { menubar },
		builders: { createMenu },
	} = createMenubar();
	const {
		elements: { trigger: file, menu: fileMenu, item: fileItem },
	} = createMenu();
	const {
		elements: { trigger: edit, menu: editMenu, item: editItem },
	} = createMenu();
</script>

<div use:melt={$menubar}>
	<button type="button" use:melt={$file} data-testid="file">File</button>
	<div use:melt={$fileMenu}><div use:melt={$fileItem}>New file</div></div>
	<button type="button" use:melt={$edit} data-testid="edit">Edit</button>
	<div use:melt={$editMenu}><div use:melt={$editItem}>Undo</div></div>
</div>
