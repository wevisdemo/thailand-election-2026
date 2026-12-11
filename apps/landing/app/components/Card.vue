<script setup lang="ts">
const props = defineProps<{
	data: {
		date: string;
		id: string;
		image: string | null;
		link: string;
		title: string;
		description?: string;
	};
}>();
</script>

<template>
	<a :href="data.link" target="_blank" rel="noopener noreferrer">
		<div
			class="bg-bg flex h-full w-[260px] cursor-pointer flex-col rounded-2xl border-2 p-[18px] text-left transition-all duration-300 ease-in-out hover:shadow-[6px_6px_4px_0px_rgba(0,0,0,0.4)] md:w-[300px]"
		>
			<img v-if="data.image" :src="data.image" alt="Project Cover" />
			<div v-else class="aspect-[600/315] w-full bg-[#D9D9D9]" />
			<img
				src="/assets/images/rough-line.svg"
				class="w-full py-4"
				alt="Rough Line"
			/>
			<p class="font-kondolar text-h9 mb-2 text-left font-bold text-pretty">
				{{ data.title }}
			</p>
			<p class="text-b6">
				{{ data.description }}
			</p>
		</div>
	</a>
</template>

<style scoped></style>
