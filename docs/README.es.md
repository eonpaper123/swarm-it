**📋 Pega esto en Codex para instalar y configurar Swarm It**

```text
Revisa e instala https://github.com/eonpaper123/swarm-it para todos mis proyectos de Codex, añade el comando «swarm it» a mi AGENTS.md global sin sobrescribir las reglas existentes y comprueba que funcione.
```

<p align="center">
  <img src="../assets/swarm-it.svg" width="100%" alt="Swarm It — despega un escuadrón de abejas pixeladas">
</p>

<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.hi.md">हिन्दी</a> · <b>Español</b> · <a href="README.ar.md">العربية</a> · <a href="README.fr.md">Français</a> · <a href="README.bn.md">বাংলা</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.ur.md">اردو</a> · <a href="README.ru.md">Русский</a>
</p>

# Tu lista de pendientes ya tiene depredador natural. 🐝

**Escribe `swarm it`. Dos palabras y todo un equipo de ingeniería levanta el vuelo.**

Un agente persigue el fallo. Otro interroga a las pruebas. Un tercero escarba en ese commit que *seguro que no tuvo nada que ver*. Tú recibes una sola respuesta, con pruebas en mano.

Swarm It es una [habilidad de Codex](https://learn.chatgpt.com/docs/build-skills) que pone a trabajar a tantos [subagentes nativos](https://learn.chatgpt.com/docs/agent-configuration/subagents) como permitan la tarea, tu sesión y tu equipo. Comprueba el uso de CPU y memoria antes de cada oleada. Cuantos más agentes, mayor puede ser el consumo de tokens. Lo fácil es escribir las dos palabras.

## Pruébalo con ese fallo que solo aparece los viernes

```text
A veces el sistema cobra dos veces al reintentar un pago. Swarm it.
Solo lectura. Sigue el rastro en el cliente, la API y las pruebas.
Dame un caso mínimo reproducible y justifica cada conclusión con datos.
```

Así podría repartirse la investigación.

| Responsable | Pregunta por resolver |
| --- | --- |
| 🐝 Cliente | ¿Se vuelve a enviar la solicitud al agotarse el tiempo de espera? |
| 🐝 API | ¿El reintento reutiliza el identificador de la solicitud original? |
| 🐝 Pruebas | ¿Podemos reproducir un pago que se procesa con éxito pero cuya respuesta se pierde? |
| 👑 Coordinación | ¿Qué explicación resiste las tres comprobaciones? |

¿Ya estás a mitad de una tarea complicada? Envía **`swarm it`** en tu próximo mensaje. ¿Solo hay que corregir una errata? Con una abeja basta.

## Instala con un solo comando

Necesitas una sesión local de Codex con subagentes, Git y una versión LTS vigente de Node.js para medir la carga. Puedes ahorrarte el `npm install`, la clave de API adicional y la configuración de Fleet.

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

Abre un chat nuevo en Codex e invoca la habilidad por su nombre.

```text
$swarm-it Revisa si mis cambios funcionan bien, si son accesibles y qué pruebas faltan.
```

**¿Quieres tener siempre a mano el atajo de dos palabras?** Añade esta línea al archivo `AGENTS.md` que esté en uso (normalmente `~/.codex/AGENTS.md` para todos los proyectos) y abre un chat nuevo.

```md
Cuando use "swarm it" como orden, aplica la habilidad swarm-it a la tarea actual. Ignora las citas, las negaciones y las preguntas sobre la expresión.
```

## El enjambre a toda máquina. Tu portátil con aire para respirar.

El agente principal cuenta las tareas útiles y los huecos disponibles. Después consulta a un pequeño [script local](../scripts/local-budget.cjs) para decidir cuánto trabajo puede poner en marcha. Vuelve a comprobar la carga antes de enviar refuerzos. No cambia la configuración permanente ni deja servicios en segundo plano.

| Ejemplo con seis tareas listas y seis huecos libres | Subagentes nuevos | Procesos locales de CPU |
| --- | ---: | ---: |
| 8 CPU lógicas, 75% de capacidad libre, presión de memoria normal | 6 | 4 |
| Mismo equipo, aviso de presión de memoria | 3 | 0 |
| Presión de memoria crítica | 0 | 0 |

Son **ejemplos de reparto del trabajo**. Para las tareas locales, el script procura dejar libre un 20% de la capacidad total de CPU. Si hay un aviso de memoria, divide entre dos el número objetivo de subagentes, redondea hacia arriba y aplaza las tareas pesadas. Si faltan mediciones, Codex puede aumentar el paralelismo con cautela. Estos límites son orientativos. Tu sesión determina cuántos agentes llegan a arrancar y trabajar en paralelo puede salir más caro o llevar más tiempo.

## Echa un vistazo al motor

Desde la carpeta que acabas de clonar, ejecuta la misma comprobación que usa Codex. Los argumentos indican las **tareas nuevas que ya pueden empezar** y los **subagentes que ya están activos**. El script solo devuelve una estimación de la capacidad disponible.

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

El script usa módulos integrados de Node y lecturas del sistema local. No hace solicitudes de red. Codex mantiene sus permisos y su tratamiento habitual de los datos. Lee la [habilidad](../SKILL.md), examina las [pruebas](../tests/local-budget.test.cjs) o envía una pull request con ese caso que hizo sudar a tu equipo.

[MIT](../LICENSE) · Proyecto independiente de la comunidad, sin afiliación con OpenAI.
