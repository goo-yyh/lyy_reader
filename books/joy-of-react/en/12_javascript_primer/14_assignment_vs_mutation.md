# Assignment Vs. Mutation

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/11-assignment-vs-mutation

The `const` keyword in JavaScript is used to declare a constant. Constants are often thought of as “variables that can't change”:

```js
const hi = 5;

hi = 10;
// 🛑 Uncaught TypeError: Assignment to constant variable.

console.log(hi);
// -> 5
```

Curiously, though, when I create an *object* using const, I'm free to change it:

```js
const person = {
  name: 'Hassan',
};

person.name = 'Sujata';
// Seems to work?? 🤔

console.log(person);
// -> { name: 'Sujata' }
```

How come I was able to change the `person` variable? I used `const`!

To make sense of this apparent contradiction, we need to learn about the difference between *assignment* and *mutation*. This is a core concept in JavaScript, and *so many things* make more sense when you have a clear understanding of this distinction.

Let's go!

## Variable names as labels

So, here's a perfectly-valid JavaScript program:

```js
5;
```

Here's another one:

```js
['apple', 'banana', 'cherry'];
```

As we learned earlier, a JavaScript program is composed of statements, and statements have “expression slots”. In both of these cases, the statement includes nothing *but* an expression slot. We're creating some *stuff* (a number, an array) and storing it in memory.

These programs aren't terribly useful, however. We have no way of accessing the data we created!

Variables allow us to stick a label on the things we create, so that we can reference them later:

```js
// Create it now...
const fruits = ['apple', 'banana', 'cherry'];

// ...and access it later:
console.log(fruits);
// -> ['apple', 'banana', 'cherry']
```

When I was first learning to program, I thought that the code was executed from left to right: first we create a `fruits` variable, like an empty box, and then we assemble our array within that box.

It turns out that this isn't really the right mental model. It's more accurate to say that the array gets created first, and then we point our `fruits` label at it.

> “Variables”?
>
> In this course, I'm going to use the term “variable” to refer to any names given to data, regardless of whether we use `let` or `const`:
>
> ```js
> // This is a variable:
> let age = 26;
>
> // This is a variable too:
> const favouriteColor = 'hotpink';
> ```
>
> I recognize that this is confusing; the term “variable” implies that something can *vary!* Unfortunately, “variable” is the established umbrella term in JavaScript, including both `let` and `const` (as well as the deprecated `var` keyword).

## Reassigning our labels

When we use the `let` keyword to create a variable, we're able to change which “thing” that label refers to.

For example, we can point our `fruits` label at a new value:

let

fruits

['apple', 'banana', 'cherry']

['durian', 'eggplant', 'fig']

['honeydew']

27

null

![](../../images/12_javascript_primer_14_01_reassignable_thumbnail.png)

This is known as *re-assignment.* We're saying that actually, the `fruits` label should refer to an *entirely different value:*

```js
// We start with a labeled array:
  let fruits = ['apple', 'banana', 'cherry'];

// ⚠️⚠️⚠️⚠️
// Pick a different option from the list above
// to see how it translates in code!
```

We're not modifying the *data*, we're modifying the *label*. We're detaching it from that original array, and connecting it to a new one.

By contrast, variables created with `const` **cannot be reassigned:**

const

fruits

['apple', 'banana', 'cherry']

['durian', 'eggplant', 'fig']

null

![Diagram showing that the “fruits” constant is locked to a specific value.](../../images/12_javascript_primer_14_02_diagram_showing_that_the_fruits_constant_is_locked_to_a_specific_value.png)

This is the fundamental difference between `let` and `const`. When we use `const`, we create an indestructible link between a variable name and a piece of data.

**Here's the thing, though:** we're still allowed to modify the data itself! As long as the label remains intact.

For example, with an array, we can add/remove items from that array without issue. The `fruits` variable is still connected to the same array:

const

fruits

Add Item

Remove Item

[

apple,

]

In code, this would look something like this:

```js
// Point the `fruits` label at this array:
const fruits = ['apple'];

// ⚠️ Click the “Add Item” button to mutate the array!
```

This is known as *mutation.* We're editing the value of the array by adding / removing items.

Here's another example, using an object instead of an array. We can edit the keys/values *within* the object, as long as the label keeps pointing to the same object:

const

event

{

title:

,

startsAt:

"2023-05-29T16:00:00Z"

,

duration:

4

,

confirmed:

true

,

}

**You can edit the `title` property.** This is equivalent to the following JS code:

```js
const event = {
  title: 'Change me!',
  startsAt: '2023-05-29T16:00:00Z',
  duration: 4,
  confirmed: true,
};
```

**There's a fundamental distinction between *re-assignment*** (pointing a variable name at a new thing) **and *mutation*** (editing the data within the thing)**.**

When we create a constant with `const`, we can be 100% sure that the variable will never be *re-assigned*, but no promises are made when it comes to mutation. **`const` doesn't block mutation at all.**

**There's one more wrinkle here, too:** “primitive” data types like strings and numbers are *immutable*. This makes things even more confusing. We'll discuss in the next section.

> Freezing objects and arrays
>
> So, frustratingly, the `const` keyword won't protect us from mutation. Is there some other way to guarantee that our data won't be edited?
>
> There is! It's a handy-dandy method called [Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze):
>
> ```js
> // With arrays:
> const arr = Object.freeze([1, 2, 3]);
>
> arr.push(4);
> console.log(arr);
> // -> [1, 2, 3]
>
>
> // With objects:
> const person = Object.freeze({ name: 'Hassan' });
>
> person.name = 'Sujata';
> console.log(person);
> // -> { name: 'Hassan' }
> ```
>
> As far as I know, `Object.freeze()` is bulletproof. There's no way to modify an object/array that has been frozen using this method.
>
> Note that this only does a “shallow” freeze. It won't freeze deeply-nested objects or arrays.

## Primitive data types

So far, all of the examples we've seen have involved objects and arrays. But what about if we have a “primitive” data type, like a string, a number, or a boolean value?

Let's use a number as an example:

```js
let age = 36;

age = 37;
```

How should we interpret this? Are we *reassigning* the `age` label to a new value, or are we *mutating* this number, editing `36` to be `37`?

**Here's the deal:** all primitive data types in JavaScript are *immutable*. It's impossible to "edit" the value of a number. We can only reassign the variable to a different value.

Here's how I like to think about it: Pretend that there's a big list of all possible numbers. We've assigned our `age` variable to the number 36, but we can point it at any other number in our list:

let

age

30

31

32

33

34

35

36

37

38

39

40

41

42

![](../../images/12_javascript_primer_14_03_infinite_number_picker_thumbnail.png)

To be clear, the browser doesn't *literally* have a big index of all possible numbers. The point I'm hoping to illustrate here is that the *numbers themselves* can't be changed. We can only change which number the label is pointing to.

This is true for all primitive value types, including strings, boolean values, null, and so on.

> A thought experiment
>
> As mentioned, primitive values are “immutable” in JavaScript; they can't be edited.
>
> But what if they could? What would the syntax be like, if the numbers themselves *could* be mutated?
>
> It would look something like this:
>
> ```js
> // Edit the value of the number 36:
> 36 = 37;
>
> // The number 36 no longer exists!
> console.log(36); // 37
> ```
>
> The whole idea with “mutation” is that it *fundamentally changes that value*. When we mutate an object, we change the “essence” of that object, and we can see those changes when we reference them:
>
> ```js
> const me = { age: 36 };
> me.age = 37;
>
> console.log(me);
> // -> { age: 37 }
> ```
>
> And so, if we *could* mutate primitive values in JavaScript, it would mean essentially overwriting certain numbers so that they could never be referenced again!
>
> This would obviously be confusing and unhelpful, which is why primitives are immutable in JavaScript.
