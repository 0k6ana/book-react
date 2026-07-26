(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/components/AdminBookTable/AdminBookTable.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "actions": "AdminBookTable-module__H-ZGKW__actions",
  "deleteButton": "AdminBookTable-module__H-ZGKW__deleteButton",
  "editButton": "AdminBookTable-module__H-ZGKW__editButton",
  "empty": "AdminBookTable-module__H-ZGKW__empty",
  "image": "AdminBookTable-module__H-ZGKW__image",
  "table": "AdminBookTable-module__H-ZGKW__table",
  "wrapper": "AdminBookTable-module__H-ZGKW__wrapper",
});
}),
"[project]/app/components/AdminBookTable/AdminBookTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminBookTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/app/components/AdminBookTable/AdminBookTable.module.css [app-client] (css module)");
"use client";
;
;
;
function AdminBookTable(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "fe32b90e43bb4a802cf873e748b00741b92acbba03d8ab743ea1c88bcb0a2d18") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "fe32b90e43bb4a802cf873e748b00741b92acbba03d8ab743ea1c88bcb0a2d18";
    }
    const { books, onEdit, onDelete } = t0;
    if (books.length === 0) {
        let t1;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].empty,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Книг поки немає."
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                    lineNumber: 35,
                    columnNumber: 42
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                lineNumber: 35,
                columnNumber: 12
            }, this);
            $[1] = t1;
        } else {
            t1 = $[1];
        }
        return t1;
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Фото"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Назва"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 34
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Автор"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 48
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Жанр"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 62
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Ціна"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 75
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Кількість"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 88
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Дії"
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 44,
                        columnNumber: 106
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                lineNumber: 44,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== books || $[4] !== onDelete || $[5] !== onEdit) {
        let t3;
        if ($[7] !== onDelete || $[8] !== onEdit) {
            t3 = ({
                "AdminBookTable[books.map()]": (book)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: book.image,
                                    alt: book.title,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].image
                                }, void 0, false, {
                                    fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                    lineNumber: 54,
                                    columnNumber: 70
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 66
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: book.title
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 141
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: book.author
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 162
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: book.genre
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 184
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: [
                                    book.price,
                                    " ₴"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 205
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: book.stock
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 228
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].actions,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].editButton,
                                            onClick: {
                                                "AdminBookTable[books.map() > <button>.onClick]": ()=>onEdit(book)
                                            }["AdminBookTable[books.map() > <button>.onClick]"],
                                            children: "Редагувати"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                            lineNumber: 54,
                                            columnNumber: 285
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].deleteButton,
                                            onClick: {
                                                "AdminBookTable[books.map() > <button>.onClick]": ()=>onDelete(book.id)
                                            }["AdminBookTable[books.map() > <button>.onClick]"],
                                            children: "Видалити"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                            lineNumber: 56,
                                            columnNumber: 87
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                    lineNumber: 54,
                                    columnNumber: 253
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                                lineNumber: 54,
                                columnNumber: 249
                            }, this)
                        ]
                    }, book.id, true, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 54,
                        columnNumber: 48
                    }, this)
            })["AdminBookTable[books.map()]"];
            $[7] = onDelete;
            $[8] = onEdit;
            $[9] = t3;
        } else {
            t3 = $[9];
        }
        t2 = books.map(t3);
        $[3] = books;
        $[4] = onDelete;
        $[5] = onEdit;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[10] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrapper,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].table,
                children: [
                    t1,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: t2
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                        lineNumber: 76,
                        columnNumber: 78
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
                lineNumber: 76,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/components/AdminBookTable/AdminBookTable.tsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[10] = t2;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    return t3;
}
_c = AdminBookTable;
var _c;
__turbopack_context__.k.register(_c, "AdminBookTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/books/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminBooksPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/AdminBookTable/AdminBookTable.tsx [app-client] (ecmascript)");
"use client";
;
;
;
function AdminBooksPage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "cdc67cf3585e82ffeb179007fad40448a156b3dd6f778a3e50069b92205bdbd9") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cdc67cf3585e82ffeb179007fad40448a156b3dd6f778a3e50069b92205bdbd9";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const books = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = function handleEdit(book) {
            console.log("\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u0442\u0438:", book);
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const handleEdit = t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        const handleDelete = function handleDelete(id) {
            console.log("\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438:", id);
        };
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminBookTable$2f$AdminBookTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            books: books,
            onEdit: handleEdit,
            onDelete: handleDelete
        }, void 0, false, {
            fileName: "[project]/app/admin/books/page.tsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c = AdminBooksPage;
var _c;
__turbopack_context__.k.register(_c, "AdminBooksPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_b976bfe4._.js.map