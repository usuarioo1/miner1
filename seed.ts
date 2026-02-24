import { prisma } from "./lib/prisma.js";

async function main() {
    console.log("🌱 Iniciando seed de datos...");

    // Crear 5 usuarios con sus posts
    const usuarios = [
        {
            name: "Carlos Rodríguez",
            email: "carlos@example.com",
            posts: [
                {
                    title: "Introducción a TypeScript",
                    content: "TypeScript es un superset de JavaScript que añade tipos estáticos.",
                    published: true,
                },
            ],
        },
        {
            name: "María González",
            email: "maria@example.com",
            posts: [
                {
                    title: "Guía de React",
                    content: "React es una biblioteca de JavaScript para construir interfaces de usuario.",
                    published: true,
                },
            ],
        },
        {
            name: "Juan Pérez",
            email: "juan@example.com",
            posts: [
                {
                    title: "Node.js en producción",
                    content: "Mejores prácticas para desplegar aplicaciones Node.js.",
                    published: false,
                },
            ],
        },
        {
            name: "Ana Martínez",
            email: "ana@example.com",
            posts: [
                {
                    title: "Bases de datos con Prisma",
                    content: "Prisma hace que trabajar con bases de datos sea más fácil.",
                    published: true,
                },
            ],
        },
        {
            name: "Pedro López",
            email: "pedro@example.com",
            posts: [
                {
                    title: "Express.js básico",
                    content: "Cómo crear un servidor web con Express.js.",
                    published: true,
                },
            ],
        },
    ];

    // Crear usuarios con sus posts
    for (const userData of usuarios) {
        const user = await prisma.user.create({
            data: {
                name: userData.name,
                email: userData.email,
                posts: {
                    create: userData.posts,
                },
            },
            include: {
                posts: true,
            },
        });
        console.log(`✅ Usuario creado: ${user.name} con ${user.posts.length} post(s)`);
    }

    // Obtener el primer usuario para agregar posts adicionales
    const firstUser = await prisma.user.findFirst();

    if (firstUser) {
        // Crear 4 posts adicionales para el primer usuario
        const additionalPosts = [
            {
                title: "Docker para desarrolladores",
                content: "Containeriza tus aplicaciones con Docker.",
                published: true,
                authorId: firstUser.id,
            },
            {
                title: "Git y GitHub",
                content: "Control de versiones con Git.",
                published: true,
                authorId: firstUser.id,
            },
            {
                title: "Testing con Jest",
                content: "Escribe tests unitarios para tu código.",
                published: false,
                authorId: firstUser.id,
            },
            {
                title: "API REST con Express",
                content: "Construye APIs RESTful profesionales.",
                published: true,
                authorId: firstUser.id,
            },
        ];

        for (const postData of additionalPosts) {
            const post = await prisma.post.create({
                data: postData,
            });
            console.log(`✅ Post adicional creado: ${post.title}`);
        }
    }

    // Mostrar resumen
    const totalUsers = await prisma.user.count();
    const totalPosts = await prisma.post.count();

    console.log("\n📊 Resumen:");
    console.log(`Total de usuarios: ${totalUsers}`);
    console.log(`Total de posts: ${totalPosts}`);
}

main()
    .then(async () => {
        console.log("\n✨ Seed completado exitosamente!");
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error("❌ Error al ejecutar seed:", e);
        await prisma.$disconnect();
        process.exit(1);
    });
