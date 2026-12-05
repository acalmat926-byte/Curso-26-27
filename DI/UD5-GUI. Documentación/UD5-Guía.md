# UD5 - GUI. Documentación


Documentar una aplicación es dejar por escrito 
- **cómo está hecha** 
- **cómo se instala**   
- **cómo se usa**

, para que otras personas puedan entenderla, mantenerla y manejarla sin depender de quien la creó.

---

## 1. ¿Qué documentamos y para quién?

No hay un único documento: cada uno tiene un destinatario distinto.

| Tipo | Para quién | Responde a... |
|---|---|---|
| **Documentación técnica** | Desarrolladores | ¿Cómo está construida? |
| **Manual de usuario** | Usuarios finales | ¿Cómo hago X? |
| **Guía de referencia** | Usuarios y desarrolladores | ¿Qué hace cada pantalla, función o componente? |
| **Manuales de instalación, configuración y administración** | Personal técnico | ¿Cómo lo pongo en marcha y lo mantengo? |
| **Tutoriales** | Quien empieza | ¿Cómo aprendo a hacer esto paso a paso? |

> 💡 **Primera regla:** antes de escribir, piensa quién lo va a leer, qué nivel técnico tiene y qué quiere conseguir.

---

## 2. Herramientas y filosofía *docs as code*

La idea moderna es tratar la documentación **como si fuera código**, se guarda en Git junto al proyecto y se genera automáticamente.

Hay dos grandes familias de herramientas:

- **Generadores a partir del código**: leen los comentarios del código y producen documentación. Así se comenta una vez y se documenta siempre.
- **Generadores de sitios**: convierten ficheros Markdown en una web estática con índice y buscador.

Para elegir una herramienta se mira: licencia, formatos de salida, integración con el entorno, mantenimiento y curva de aprendizaje.

### Las más adecuadas para Angular

| Herramienta | Qué aporta | Quién lo lee 
|---|---|---|
| **Compodoc** | Documentación técnica automática: módulos, componentes, servicios y rutas. | Desarrolladores
| **MkDocs** | Manuales, tutoriales, FAQs, escritos en Markdown, en forma de web con buscador y navegación. | Usuarios y administradores
| **Storybook** | Documentación visual e interactiva de componentes. | Desarroladores y diseñadores


---

## 3. Formatos y publicación

Una buena documentación se puede ofrecer en distintos formatos: **HTML**, **PDF** o **Markdown**.

Un sitio de ayuda bien montado tiene:

- Un **índice** y una **navegación** clara.
- Un **buscador**.
- **Enlaces cruzados** entre páginas.
- Un **glosario**.

Se suele **publicar como sitio estático**, por ejemplo con **GitHub Pages**, integrado en el flujo de trabajo del proyecto.

---

## 4. Ayuda dentro de la aplicación (ayuda contextual)

La **ayuda sensible al contexto** aparece según lo que el usuario está haciendo (pantalla, campo, estado o rol), **sin que tenga que ir a buscarla**.

**Niveles de contexto:** aplicación → pantalla → campo → acción.

**Formas habituales:**

- Tooltips y textos de ayuda en formularios.
- Mensajes de validación.
- Diálogos o paneles de ayuda.
- Tours guiados.
- Enlaces de tipo "¿necesitas ayuda?".

**Cómo hacerla bien:**

- Breve, en el momento justo y no intrusiva, con lenguaje claro.
- Accesible: usable con teclado y lector de pantalla (`aria-describedby`, `aria-label`).
- Con los textos **separados del código**, para poder cambiarlos sin tocar los componentes.
- Asociada a la **ruta o al componente activo**.

> 🅰️ **En Angular Material:** `matTooltip`, `mat-hint`, `mat-error`, `MatDialog`, `MatSidenav`.

---

## 5. Documentar los datos

La **información persistente** es la que sobrevive al cierre de la aplicación: base de datos, ficheros, `localStorage` o servicios remotos. Hay que documentar cómo está organizada:

- **Modelo de datos**: entidades, atributos, relaciones y cardinalidades.
- **Diagramas**: entidad-relación o de clases (UML). Se pueden escribir como código con **Mermaid**.
- **Diccionario de datos**: una tabla con nombre, tipo, longitud, restricciones, valor por defecto y descripción de cada campo.
- **Contrato de la API**: endpoints, métodos, parámetros, códigos de respuesta y ejemplos.

---

## 6. Los manuales

### Manual de usuario y guía de referencia

| | Manual de usuario | Guía de referencia |
|---|---|---|
| **Ejemplo** | «Crear una cuenta, configurar el perfil y publicar una entrada». | «Qué hace cada opción de configuración» o «qué significa cada estado de un pedido». |
| **Qué es** | Explica cómo usar la aplicación para realizar tareas habituales o alcanzar objetivos concretos. | Reúne información detallada y exacta sobre funciones, opciones, comandos o elementos de la aplicación. |
| **Cómo se organiza** | Por tareas y en el orden en que se realizan. | Por componentes, opciones o conceptos, con títulos fáciles de localizar. |
| **Cómo se utiliza** | Se lee de principio a fin o siguiendo los pasos necesarios para aprender o resolver una actividad. | Se consulta cuando ya se conoce el tema y se necesita comprobar un dato específico. |

**Consejos de redacción:**

- Lenguaje claro y directo, en voz activa.
- Pasos numerados y términos coherentes.
- Capturas anotadas, diagramas de flujo e iconos de aviso (nota, precaución, consejo).
- Historial de cambios y relación con la versión de la aplicación.

### Manuales técnicos

Dirigidos a **personal técnico**, no al usuario final:

| Manual | Qué incluye |
|---|---|
| **Instalación** | Requisitos (hardware, software, versiones), dependencias, pasos, verificación y desinstalación. |
| **Configuración** | Parámetros, variables de entorno, ficheros de configuración y entornos (desarrollo, pruebas, producción). |
| **Administración** | Usuarios y roles, copias de seguridad, logs, actualizaciones, seguridad e incidencias. |

También se explica el **despliegue**: compilar para producción, servidores web, nociones de contenedores, ...
---

## 7. Tutoriales

Un tutorial **enseña haciendo**, de forma guiada. No es lo mismo que otros documentos. El objetivo es que quien lo sigue aprenda a hacer algo concreto, practicándolo paso a paso, y llegue a un resultado que pueda comprobar.

**Diseño didáctico:** de lo simple a lo complejo, un objetivo por tutorial y pasos pequeños que se puedan verificar.

**Formatos y herramientas:** texto con capturas, GIF animados, vídeo o tutorial interactivo dentro de la propia aplicación.

> 🧪 **Para comprobar su calidad:** pruébalo con alguien que no conozca la aplicación.

---

## 8. Buenas prácticas generales

- **Documentación viva**: se mantiene actualizada junto al código.
- **Ciclo de vida del software**: en cada fase se documenta algo distinto (análisis, diseño, desarrollo, despliegue, mantenimiento).
- **Calidad**: completa, precisa, coherente, accesible y fácil de encontrar.


# 📝 TSDoc en Angular(Compodoc)

## 1. ¿Qué es TSDoc?

**TSDoc** es un estándar para escribir **comentarios de documentación en TypeScript**. Sirve para que herramientas como **Compodoc** o **Storybook** lean tus comentarios y los conviertan automáticamente en documentación.

> 💡 La idea: **comentas el código una vez** y la documentación se genera sola.

Es el equivalente a JSDoc (JavaScript) o Javadoc (Java), pero adaptado a TypeScript. 

---

## 2. Anatomía de un comentario

Un comentario TSDoc **empieza con `/**`** (dos asteriscos) y se coloca **justo encima** de lo que describe.

```ts
/**
 * Resumen breve en una frase (qué hace).
 *
 * Descripción más larga, si hace falta (opcional).
 *
 * @param nombre Descripción del parámetro.
 * @returns Descripción de lo que devuelve.
 */
```

| Comentario | ¿Genera documentación? |
|---|---|
| `/** ... */` | ✅ Sí |
| `/* ... */` | ❌ No |
| `// ...` | ❌ No |

---

## 3. Etiquetas más útiles

| Etiqueta | Para qué sirve | Ejemplo |
|---|---|---|
| `@param` | Describe un parámetro | `@param id Identificador del cliente.` |
| `@returns` | Describe lo que devuelve | `@returns Lista de clientes activos.` |
| `@example` | Muestra un ejemplo de uso | `@example servicio.buscar('Ana');` |
| `@deprecated` | Marca algo que ya no debe usarse | `@deprecated Usa buscarPorNombre().` |
| `@see` | Remite a algo relacionado | `@see ClienteService` |
| `@remarks` | Añade explicaciones largas | `@remarks Solo funciona con sesión iniciada.` |
| `@ignore` | Excluye el elemento de la documentación de Compodoc | `@ignore` |

---

## 4. Ejemplos en Angular

### 4.1 Componente

Documenta el componente, sus `@Input()` y sus `@Output()`: son lo que verá quien lo use.

```ts
/**
 * Tarjeta que muestra los datos básicos de un cliente.
 *
 * @example
 * <app-cliente-card [nombre]="'Ana'" (seleccionado)="abrirFicha($event)" />
 */
@Component({
  selector: 'app-cliente-card',
  templateUrl: './cliente-card.component.html',
})
export class ClienteCardComponent {
  /** Nombre completo del cliente. */
  @Input() nombre = '';

  /** Si es `true`, la tarjeta se muestra resaltada. */
  @Input() destacado = false;

  /** Se emite con el identificador del cliente al hacer clic en la tarjeta. */
  @Output() seleccionado = new EventEmitter<number>();
}
```

### 4.2 Servicio

Documenta cada método público: qué hace, qué recibe y qué devuelve.

```ts
/**
 * Gestiona las operaciones con clientes contra la API.
 */
@Injectable({ providedIn: 'root' })
export class ClienteService {

  /**
   * Obtiene un cliente por su identificador.
   *
   * @param id Identificador único del cliente.
   * @returns Un observable con el cliente encontrado.
   */
  obtenerPorId(id: number): Observable<Cliente> { ... }

  /**
   * Elimina un cliente.
   *
   * @deprecated Usa `desactivar()`: ya no se borran clientes definitivamente.
   * @param id Identificador del cliente a eliminar.
   */
  eliminar(id: number): Observable<void> { ... }
}
```

### 4.3 Interfaz o modelo

Muy importante para documentar la **estructura de los datos**: cada campo con su significado.

```ts
/**
 * Representa a un cliente de la aplicación.
 */
export interface Cliente {
  /** Identificador único generado por el servidor. */
  id: number;

  /** Nombre completo. */
  nombre: string;

  /** Correo electrónico. Opcional. */
  email?: string;

  /** Fecha de alta, en formato ISO 8601 (`2026-01-31`). */
  fechaAlta: string;
}
```

### 4.4 Pipe

```ts
/**
 * Convierte un importe numérico en texto con el símbolo del euro.
 *
 * @example
 * {{ 12.5 | euros }}   // "12,50 €"
 */
@Pipe({ name: 'euros', standalone: true })
export class EurosPipe implements PipeTransform {

  /**
   * @param valor Importe a formatear.
   * @returns El importe formateado como texto.
   */
  transform(valor: number): string { ... }
}
```

---



## 5. Buenas prácticas

1. **La primera frase es el resumen**: breve, clara, empezando por un verbo ("Obtiene...", "Calcula...", "Muestra...").
2. **Explica el *qué* y el *por qué***, no el *cómo* (eso ya lo dice el código).
3. **No repitas los tipos**: están en TypeScript.
4. **Usa `@example`** en lo que no sea evidente; los ejemplos son lo que más se agradece.
5. **Mantén los comentarios actualizados**: un comentario que miente es peor que no tener ninguno.


---

## 6. Checklist rápido

- [ ] ¿Todos los comentarios empiezan por `/**`?
- [ ] ¿Cada componente, servicio, pipe y directiva tiene descripción?
- [ ] ¿Cada `@Input()` y `@Output()` tiene su comentario?
- [ ] ¿Los métodos públicos de los servicios tienen `@param` y `@returns`?
- [ ] ¿Cada campo de las interfaces está explicado?
- [ ] ¿Hay `@example` en lo menos evidente?
- [ ] ¿He revisado el resultado en Compodoc?
