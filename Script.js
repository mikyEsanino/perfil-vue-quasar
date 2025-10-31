// App Vue + Quasar: Carta de presentación con componentes
(() => {
	// Guard: si Vue o Quasar no cargaron desde la CDN (bloqueador, sin internet, etc.)
	if (typeof window.Vue === 'undefined' || typeof window.Quasar === 'undefined') {
		const root = document.getElementById('q-app');
		if (root) {
			root.innerHTML = `
				<div class="fallback-error">
					No se pudo cargar la app porque las librerías de Vue/Quasar no están disponibles.<br />
					Verifica tu conexión a internet o desactiva el bloqueo de scripts del navegador (por ejemplo, Brave Shields) y vuelve a intentar.
				</div>
			`;
		}
		console.error('Vue o Quasar no están disponibles. ¿Bloqueo de CDN o sin conexión?');
		return;
	}

	const { createApp, ref, computed } = window.Vue;

	// Components
	const AboutCard = {
		name: 'AboutCard',
		props: { profile: { type: Object, required: true } },
		setup(props) {
			const initials = computed(() => {
				return props.profile.name
					.split(' ')
					.filter(Boolean)
					.slice(0, 2)
					.map(w => w[0]?.toUpperCase())
					.join('');
			});
			const firstName = computed(() => props.profile.name.split(' ')[0] || props.profile.name);
			return { initials, firstName };
		},
		template: `
			<q-card class="q-pa-md" flat bordered>
				<div class="row items-center q-col-gutter-md">
					<div class="col-auto">
						<q-avatar size="96px" color="primary" text-color="white">
							{{ initials }}
						</q-avatar>
					</div>
					<div class="col">
						<div class="text-h5 q-mb-xs">Hola, soy {{ firstName }} 🐝</div>
						<div class="text-body1 text-grey-7">{{ profile.summary }}</div>
						<div class="q-mt-md">
							<q-btn flat color="primary" label="Contacto" icon="mail" href="#contact" class="q-mr-sm" />
							<q-btn flat color="primary" label="Proyectos" icon="folder" href="#projects" />
						</div>
					</div>
				</div>
			</q-card>
		`
	};

	const SkillsChips = {
		name: 'SkillsChips',
		props: { skills: { type: Array, required: true } },
		template: `
			<q-card flat bordered class="q-pa-md q-mt-md">
				<q-card-section>
					<div class="text-h6">Tecnologías en interés</div>
				</q-card-section>
				<q-card-section>
					<div class="row q-col-gutter-sm">
						<div v-for="s in skills" :key="s.label" class="col-auto">
							<q-chip outline color="primary" text-color="primary">
								<template v-if="s.img" #avatar>
									<img :src="s.img" :alt="s.alt || s.label" style="width:18px;height:18px;object-fit:contain" />
								</template>
								{{ s.label }}
							</q-chip>
						</div>
					</div>
				</q-card-section>
			</q-card>
		`
	};

	const ProjectsList = {
		name: 'ProjectsList',
		props: { projects: { type: Array, required: true } },
		methods: {
			open(url) {
				if (url) Quasar.openURL(url);
			}
		},
		template: `
			<q-card flat bordered class="q-pa-md q-mt-md" id="projects">
				<q-card-section>
					<div class="text-h6">Proyectos</div>
				</q-card-section>
				<q-separator />
				<q-list separator>
					<q-item v-for="p in projects" :key="p.title" class="q-py-md">
						<q-item-section>
							<div class="text-subtitle1">{{ p.title }}</div>
							<div class="text-caption text-grey-7 q-mt-xs">{{ p.description }}</div>
							<div class="q-mt-sm">
								<q-btn color="dark" glossy icon="code" label="Ver en GitHub" @click="open(p.github)" />
							</div>
						</q-item-section>
					</q-item>
				</q-list>
			</q-card>
		`
	};

	const InterestsCard = {
		name: 'InterestsCard',
		props: { text: { type: String, required: true } },
		template: `
			<q-card flat bordered class="q-pa-md q-mt-md">
				<q-card-section>
					<div class="text-h6">Intereses</div>
				</q-card-section>
				<q-card-section>
					<div class="text-body2 text-grey-7">{{ text }}</div>
				</q-card-section>
			</q-card>
		`
	};

	const ContactList = {
		name: 'ContactList',
		props: { items: { type: Array, required: true } },
		methods: {
			open(url) { if (url) Quasar.openURL(url); }
		},
		template: `
			<q-card flat bordered class="q-pa-md q-mt-md" id="contact">
				<q-card-section>
					<div class="text-h6">Contacto</div>
				</q-card-section>
				<q-list bordered separator>
					<q-item v-for="c in items" :key="c.label" clickable @click="open(c.href)">
						<q-item-section side>
							<q-icon :name="c.icon" color="primary" />
						</q-item-section>
						<q-item-section>
							<div class="text-body2"><span class="text-grey-7">{{ c.label }}:</span> {{ c.text }}</div>
						</q-item-section>
						<q-item-section side v-if="c.href">
							<q-icon name="open_in_new" color="grey" />
						</q-item-section>
					</q-item>
				</q-list>
			</q-card>
		`
	};

	const SiteFooter = {
		name: 'SiteFooter',
		props: { owner: { type: String, required: true } },
		setup() {
			const year = new Date().getFullYear();
			return { year };
		},
		template: `
			<q-footer class="bg-grey-1 text-grey-7">
				<div class="container q-pa-md">
					<small>© {{ year }} {{ owner }}</small>
				</div>
			</q-footer>
		`
	};

	// Root app
	const App = {
		name: 'App',
		components: { AboutCard, SkillsChips, ProjectsList, InterestsCard, ContactList, SiteFooter },
		setup() {
			const profile = ref({
				name: 'José Miguel Apolaya Lira',
				summary: 'Estudiante de la carrera de Ingeniería de Tecnologías de Información y Sistemas. A corto/mediano plazo busco fortalecer mis bases en desarrollo web y móvil, y participar en proyectos reales que me permitan aprender haciendo. A largo plazo, mi objetivo es crear mi propia startup tecnológica en el ámbito del desarrollo de aplicaciones web o móviles.'
			});

			const skills = ref([
				{ label: 'HTML5', img: 'assets/HTML5_logo_and_wordmark.svg.png' },
				{ label: 'CSS3', img: 'assets/logotipo_css-min.png' },
				{ label: 'JavaScript', img: 'assets/javascript-logo.webp' },
				{ label: 'Figma', img: 'assets/figma_logo.png' },
				{ label: 'GitHub', img: 'assets/GitHub_Invertocat_Logo.svg.png' },
				{ label: 'C#', img: 'assets/Logo_C_sharp.svg.png' },
				{ label: 'SQL Server', img: 'assets/microsoft-sql-server.png' },
				{ label: 'Kotlin', img: 'assets/Kotlin_Icon.png' }
			]);

			const projects = ref([
				{
					title: 'Ají Causa - Tu Asistente Culinario Personal',
					description: 'Aplicación móvil desarrollada en Kotlin con Android Studio que permite a los usuarios buscar y guardar recetas de cocina.',
					github: 'https://github.com/AngelAguilar21/Recetario_Proyecto.git'
				}
			]);

					const contacts = ref([
						{ label: 'Email', text: 'miguel.lira2a@gmail.com', href: 'mailto:miguel.lira2a@gmail.com', icon: 'mail' },
						{ label: 'LinkedIn', text: '/in/miguel-apolaya', href: 'https://www.linkedin.com/in/miguel-apolaya', icon: 'link' },
						{ label: 'GitHub', text: '@mikyEsanino', href: 'https://github.com/mikyEsanino', icon: 'code' }
					]);

			return { profile, skills, projects, contacts };
		},
		template: `
			<q-layout view="hHh lpR fFf">
				<q-header class="bg-primary text-white">
					<q-toolbar>
						<q-toolbar-title>Carta de presentación</q-toolbar-title>
						<q-btn flat dense round icon="mail" href="#contact" aria-label="Ir a contacto" />
					</q-toolbar>
				</q-header>

				<q-page-container>
					<q-page class="q-pa-md">
						<div class="container">
							<about-card :profile="profile" />
							<skills-chips :skills="skills" />
							<projects-list :projects="projects" />
							<interests-card text="Me interesan las bases de datos, la arquitectura de software y el trabajo colaborativo en proyectos. También me llama la atención el mundo de las startups. En mi tiempo libre disfruto hacer deporte y escuchar música." />
							<contact-list :items="contacts" />
						</div>
					</q-page>
				</q-page-container>

				<site-footer owner="José Miguel Apolaya Lira" />
			</q-layout>
		`
	};

	const app = createApp(App);
	app.use(Quasar);
	app.mount('#q-app');
})();
