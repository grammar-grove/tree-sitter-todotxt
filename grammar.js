module.exports = grammar({
  name: "todotxt",

  rules: {
    source_file: ($) => {
      const item = choice($.task, $.done_task);
      return seq(repeat(seq(item, "\n")), optional(item));
    },

    task: ($) => seq(optional($.priority), optional($.date), $._task),

    done_task: ($) => seq("x", optional($.date), optional($.date), $._task),

    _task: ($) => seq(repeat1(choice($._word, $.project, $.context, $.kv))),

    date: ($) => /\d{4}-\d{2}-\d{2}/,

    project: ($) => /\+[^\s]+/,

    context: ($) => /@[^\s]+/,

    kv: ($) => /[^\s:]+:[^\s:]+/,

    priority: ($) => /\([A-Z]\)/,

    _word: ($) => /[^\s]+/,
  },
});
