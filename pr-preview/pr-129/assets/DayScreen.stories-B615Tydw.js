import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{c as i,i as a,l as o,o as s,r as c,t as l}from"./ConnectionBanner-BiV0GIp5.js";import{n as u,t as d}from"./LogFab-Ct-YZG3F.js";import{n as f,t as p}from"./week-CkeThfq8.js";import{a as m,c as h,i as ee,l as te,o as g,t as ne}from"./weekFormat-BRnJrSd8.js";import{a as _,c as re,i as ie,n as ae,r as v,s as oe,t as se}from"./day-EIVF32s-.js";import{c as ce,l as le,n as ue,s as de,t as fe,u as pe}from"./LogSheet-BV27u7F2.js";import{i as me,n as y,r as b,t as x}from"./TimeChip-Th6ycGRj.js";import{i as S,t as he}from"./useLocalCopy-CSe_Bk_-.js";import{n as ge,t as _e}from"./Phone-B6H6MekT.js";import{n as ve,t as ye}from"./RefreshedAt-CW0jsk2E.js";import{t as be}from"./useWeekEntries-D05RWUCN.js";function xe({value:e,activities:t,onChange:n,onDraft:r,disabled:i,error:a}){let o=(0,C.useId)(),[s,c]=(0,C.useState)(!1),[l,u]=(0,C.useState)(``),d=new Set(e.map(e=>e.toLowerCase())),f=t.filter(e=>e.status===`active`&&!d.has(e.name.toLowerCase())).sort((e,t)=>e.name.localeCompare(t.name)),p=e.length>=3,m=t=>{n(E([...e,t]).slice(0,3)),u(``),r?.(``),c(!1)};return(0,w.jsxs)(`div`,{className:`activity-picker`,role:`group`,"aria-label":`Activities`,children:[(0,w.jsxs)(`span`,{className:`field-label`,children:[`Activities (up to `,3,`)`]}),(0,w.jsxs)(`div`,{className:`chips`,children:[e.map(t=>(0,w.jsxs)(`button`,{type:`button`,className:`chip selected`,disabled:i,"aria-label":`Remove ${t}`,onClick:()=>n(e.filter(e=>e!==t)),children:[t,` ×`]},t)),!p&&!s&&(0,w.jsx)(`button`,{type:`button`,className:`chip add`,disabled:i,onClick:()=>c(!0),children:`+ Add`})]}),s&&!p&&(0,w.jsxs)(`div`,{className:`activity-add`,children:[(0,w.jsx)(`label`,{className:`field-label`,htmlFor:o,children:`Activity name`}),(0,w.jsx)(`input`,{id:o,className:`text`,autoFocus:!0,value:l,readOnly:i,maxLength:60,onChange:e=>{u(e.target.value),r?.(e.target.value)},onKeyDown:e=>{e.key===`Enter`&&T(l)&&(e.preventDefault(),m(l))}}),(0,w.jsx)(`div`,{className:`chips`,role:`group`,"aria-label":`Pick an Activity`,children:f.map(e=>(0,w.jsx)(`button`,{type:`button`,className:`chip`,disabled:i,onClick:()=>m(e.name),children:e.name},e.id))}),(0,w.jsxs)(`div`,{className:`row-actions`,children:[(0,w.jsx)(`button`,{type:`button`,className:`secondary`,disabled:i||!T(l),onClick:()=>m(l),children:`Add`}),(0,w.jsx)(`button`,{type:`button`,className:`link`,disabled:i,onClick:()=>{c(!1),u(``),r?.(``)},children:`Cancel`})]})]}),a&&(0,w.jsx)(`p`,{className:`error`,role:`alert`,children:a})]})}var C,w,T,E;function D(){return(D=e((()=>{C=n(),w=r(),T=e=>e.trim().replace(/\s+/g,` `),E=e=>{let t=new Set;return e.map(T).filter(e=>e&&!t.has(e.toLowerCase())&&t.add(e.toLowerCase()))},xe.__docgenInfo={description:`Change an Entry's Activities: remove one with ×, add up to 3 by picking an Active one or typing a new name (#79).
The value is the list of names; the parent saves it with the Entry.`,methods:[],displayName:`ActivityPicker`,props:{value:{required:!0,tsType:{name:`unknown`},description:``},activities:{required:!0,tsType:{name:`unknown`},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(names: string[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`void`}}},description:``},disabled:{required:!1,tsType:{name:`boolean`},description:``},onDraft:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(draft: string) => void`,signature:{arguments:[{type:{name:`string`},name:`draft`}],return:{name:`void`}}},description:`Called with the name being typed, '' once it is added or cancelled, so the parent can save it too.`},error:{required:!1,tsType:{name:`string`},description:`A message about a name, shown right under the field.`}}}})))()}function Se({entry:e,siblings:t,now:n,timeZone:r,online:i,activities:a=[],activityNames:o=[],onSave:s,onSetActivities:c,onDelete:l,onClose:u}){let d=r,[f,p]=(0,O.useState)(e.text),[h,ee]=(0,O.useState)(Date.parse(e.started_at)),[g,ne]=(0,O.useState)(Date.parse(e.ended_at)),[_,re]=(0,O.useState)(()=>[...o]),[ie,ae]=(0,O.useState)(null),[v,oe]=(0,O.useState)(),[se,ce]=(0,O.useState)(``),[ue,fe]=(0,O.useState)(),[pe,me]=(0,O.useState)(!1),y=g>n+Ce?A.entry_end_in_future:h>=g?A.entry_end_not_after_start:void 0,b=f.trim()?void 0:A.entry_text_empty,S=(0,O.useMemo)(()=>h<g?le(t,h,g,e.id)[0]:void 0,[t,h,g,e.id]),he=S&&`${S.text} ${m(Date.parse(S.started_at),d)}–${m(Date.parse(S.ended_at),d)}`,ge=e=>e===`unknown`?`Needs a connection.`:e in A?A[e]:`Couldn't save. Try again.`,_e=async(e,t)=>{ae(e),oe(void 0),fe(void 0);let n=await t();ae(null),n.ok?u():n.error===`activity_name_blank`||n.error===`activity_name_too_long`?fe(ge(n.error)):n.error!==`session_lost`&&n.error!==`entry_not_found`&&oe(ge(n.error))},ve=e=>E(e).map(e=>e.toLowerCase()).join(`|`),ye=E([..._,se]).slice(0,3),be=!!c&&ve(ye)!==ve(o),C=()=>_e(`saving`,async()=>{let e=await s({text:f.trim(),started_at:new Date(h).toISOString(),ended_at:new Date(g).toISOString(),time_zone:d});return!e.ok||!be?e:c(ye)}),w=ie!==null;return(0,k.jsxs)(`div`,{className:`entry-edit`,role:`group`,"aria-label":`Edit ${e.text}`,children:[(0,k.jsx)(`label`,{className:`field-label`,htmlFor:`edit-text-${e.id}`,children:`What I did`}),(0,k.jsx)(`input`,{id:`edit-text-${e.id}`,className:`text`,autoFocus:!0,value:f,readOnly:w,"aria-invalid":!!b,"aria-describedby":b?`edit-text-error-${e.id}`:void 0,onChange:e=>p(e.target.value),onKeyDown:e=>e.key===`Enter`&&!b&&!y&&i&&!w&&void C()}),b&&(0,k.jsx)(`p`,{id:`edit-text-error-${e.id}`,className:`error`,role:`alert`,children:b}),c&&(0,k.jsx)(xe,{value:_,activities:a,disabled:w,error:ue,onDraft:ce,onChange:e=>{re(e),fe(void 0)}}),(0,k.jsxs)(`div`,{className:`times`,children:[(0,k.jsx)(x,{label:`From`,value:m(h,d),disabled:w,invalid:!!y&&h>=g,describedBy:`edit-time-error-${e.id}`,onChange:e=>ee(te(h,e,d))}),(0,k.jsx)(x,{label:`To`,value:m(g,d),disabled:w,invalid:!!y,describedBy:`edit-time-error-${e.id}`,onChange:e=>ne(te(g,e,d))})]}),y&&(0,k.jsx)(`p`,{id:`edit-time-error-${e.id}`,className:`error`,role:`alert`,children:y}),(0,k.jsx)(de,{with:he}),!i&&(0,k.jsx)(`p`,{className:`note`,children:`Saving needs a connection.`}),v&&(0,k.jsx)(`p`,{className:`error`,role:`alert`,children:v}),(0,k.jsxs)(`div`,{className:`row-actions`,children:[(0,k.jsx)(`button`,{className:`primary small`,onClick:()=>void C(),disabled:w||!!b||!!y||!i,children:ie===`saving`?`Saving…`:`Save`}),(0,k.jsx)(`button`,{className:`secondary`,onClick:u,disabled:w,children:`Cancel`}),pe?(0,k.jsxs)(`span`,{children:[`Delete?`,` `,(0,k.jsx)(`button`,{className:`link danger`,onClick:()=>void _e(`deleting`,l),disabled:w||!i,children:`Yes`}),` `,(0,k.jsx)(`button`,{className:`link`,onClick:()=>me(!1),disabled:w,children:`No`})]}):(0,k.jsx)(`button`,{className:`link danger`,onClick:()=>me(!0),disabled:w||!i,children:`Delete`})]})]})}var O,k,Ce,A;function j(){return(j=e((()=>{O=n(),pe(),D(),ce(),y(),g(),k=r(),Ce=6e4,A={entry_text_empty:`Write what you did.`,entry_end_not_after_start:`From must be before To.`,entry_end_in_future:`To can't be later than now.`,time_zone_unknown:`Couldn't save. Try again.`,activity_name_blank:`Write an Activity name.`,activity_name_too_long:`Use 60 characters or fewer.`},Se.__docgenInfo={description:`Inline editor: the row expands in place, one at a time (AC-1.3). Save and Delete need a connection (D3).
The AC-1.2 checks apply; an overlap only warns. No form-open time is sent for an edit.
Changing the text re-tags the Entry unless its Tag source is me (the Server clears the Tag).`,methods:[],displayName:`EntryEditor`,props:{entry:{required:!0,tsType:{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},description:``},siblings:{required:!0,tsType:{name:`unknown`},description:`Other Entries of the week, for the overlap warning.`},now:{required:!0,tsType:{name:`number`},description:``},timeZone:{required:!0,tsType:{name:`string`},description:`The device zone, as the row shows it, so the row and its editor agree after a zone change.`},online:{required:!0,tsType:{name:`boolean`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:"All of mine; the picker offers the Active ones. Without `onSetActivities` there is no picker.",defaultValue:{value:`[]`,computed:!1}},activityNames:{required:!1,tsType:{name:`unknown`},description:`The Entry's current Activity names (0 to 3), oldest first.`,defaultValue:{value:`[]`,computed:!1}},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(fields: EntryFields) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},name:`fields`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onSetActivities:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(names: string[]) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:`Called after the fields are saved, and only when the list changed; empty = none.`},onDelete:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => Promise<Result<unknown>>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called after a confirmed save or delete, and on Cancel.`}}}})))()}function we({entry:e,category:t,activities:n=[],timeZone:r,onEdit:i,onTag:a}){let o=m(Date.parse(e.started_at),r),s=m(Date.parse(e.ended_at),r),c=n.map(e=>e.name).join(` · `);return(0,M.jsxs)(`div`,{className:`entry`,children:[(0,M.jsxs)(`button`,{className:`what`,onClick:i,"aria-label":`Edit ${e.text}, ${o}–${s}${c?`, ${c}`:``}`,children:[(0,M.jsx)(`span`,{className:`text`,children:e.text}),` `,(0,M.jsxs)(`span`,{className:`when`,children:[o,`–`,s]}),c&&(0,M.jsxs)(M.Fragment,{children:[` `,(0,M.jsx)(`span`,{className:`act`,children:c})]})]}),(0,M.jsxs)(`button`,{className:t?`tag`:`tag neutral`,style:t?{background:ne(t.name)}:void 0,onClick:e=>a(e.currentTarget),"aria-label":`Category: ${t?.name??`Untagged`}. Change`,children:[t?.name??`Untagged`,` ▾`]}),!t&&e.tagging_gave_up_at&&(0,M.jsx)(`span`,{className:`gaveup`,children:`Couldn't tag this one. Pick a category.`})]})}var M;function Te(){return(Te=e((()=>{g(),M=r(),we.__docgenInfo={description:`One Entry in the Day view list. Tap the text or times to edit it in place; tap the Tag to change it.
The "couldn't tag" note shows only when tagging gave up and the Entry has no Tag (AC-3.2).`,methods:[],displayName:`EntryRow`,props:{entry:{required:!0,tsType:{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},description:``},category:{required:!1,tsType:{name:`Pick`,elements:[{name:`signature['Tables']['categories']['Row']`,raw:`Tables['categories']['Row']`},{name:`union`,raw:`'id' | 'name' | 'description' | 'status'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'name'`},{name:`literal`,value:`'description'`},{name:`literal`,value:`'status'`}]}],raw:`Pick<Tables['categories']['Row'], 'id' | 'name' | 'description' | 'status'>`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:`Shown after the text as "A · B" when the Entry has any.`,defaultValue:{value:`[]`,computed:!1}},timeZone:{required:!0,tsType:{name:`string`},description:``},onEdit:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onTag:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(opener: HTMLElement) => void`,signature:{arguments:[{type:{name:`HTMLElement`},name:`opener`}],return:{name:`void`}}},description:``}}}})))()}function Ee({entry:e,categories:t,online:n,onPick:r,onClose:i,returnFocusTo:a}){let o=(0,N.useRef)(null),[s,c]=(0,N.useState)(),[l,u]=(0,N.useState)(!1),d=t.filter(e=>e.status===`active`);(0,N.useEffect)(()=>(o.current?.querySelector(`button`)?.focus(),()=>a?.focus()),[a]);let f=e=>{if(e.key===`Escape`){i();return}if(e.key!==`Tab`)return;let t=[...o.current?.querySelectorAll(`button:not(:disabled)`)??[]];if(t.length===0)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},p=async e=>{if(l)return;if(!n){c(`Needs a connection.`);return}u(!0),c(void 0);let t=await r(e);u(!1),t.ok||t.error===`entry_not_found`||t.error===`session_lost`?i():c(t.error===`category_not_active`?`Pick another category.`:t.error===`unknown`?`Needs a connection.`:`Couldn't save. Try again.`)};return(0,P.jsx)(`div`,{className:`sheet-backdrop`,onClick:i,children:(0,P.jsxs)(`div`,{ref:o,className:`sheet`,role:`dialog`,"aria-modal":`true`,"aria-label":`Category for ${e.text}`,onClick:e=>e.stopPropagation(),onKeyDown:f,children:[(0,P.jsx)(`strong`,{children:e.text}),(0,P.jsx)(`ul`,{children:d.map(t=>(0,P.jsx)(`li`,{children:(0,P.jsxs)(`button`,{onClick:()=>void p(t.id),disabled:l,children:[(0,P.jsx)(`span`,{className:`dot`,style:{background:ne(t.name)}}),t.name,t.id===e.category_id?` ✓`:``]})},t.id))}),s&&(0,P.jsx)(`p`,{className:`error`,role:`alert`,children:s}),(0,P.jsx)(`button`,{className:`secondary`,onClick:i,disabled:l,children:`Cancel`})]})})}var N,P;function De(){return(De=e((()=>{N=n(),g(),P=r(),Ee.__docgenInfo={description:`Sheet to change an Entry's Tag. Active Categories only (AC-4.1). It traps focus, Escape closes it,
and focus returns to the Tag button that opened it.`,methods:[],displayName:`TagPicker`,props:{entry:{required:!0,tsType:{name:`Pick`,elements:[{name:`intersection`,raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
> &
  // Optional until the UI fixtures and \`useLocalCopy\` carry them (they live in app/src/ui); a refresh always stores them.
  Partial<Pick<Tables['entries']['Row'], 'activity_source'>> & {
    /** The Entry's Activities (0 to 3), oldest first */
    activity_ids?: string[];
  }`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`| 'id'
| 'text'
| 'started_at'
| 'ended_at'
| 'time_zone'
| 'category_id'
| 'tag_source'
| 'suggested_category_id'
| 'tagging_gave_up_at'
| 'created_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`},{name:`literal`,value:`'category_id'`},{name:`literal`,value:`'tag_source'`},{name:`literal`,value:`'suggested_category_id'`},{name:`literal`,value:`'tagging_gave_up_at'`},{name:`literal`,value:`'created_at'`}]}],raw:`Pick<
  Tables['entries']['Row'],
  | 'id'
  | 'text'
  | 'started_at'
  | 'ended_at'
  | 'time_zone'
  | 'category_id'
  | 'tag_source'
  | 'suggested_category_id'
  | 'tagging_gave_up_at'
  | 'created_at'
>`},{name:`Partial`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`literal`,value:`'activity_source'`}],raw:`Pick<Tables['entries']['Row'], 'activity_source'>`}],raw:`Partial<Pick<Tables['entries']['Row'], 'activity_source'>>`},{name:`signature`,type:`object`,raw:`{
  /** The Entry's Activities (0 to 3), oldest first */
  activity_ids?: string[];
}`,signature:{properties:[{key:`activity_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`The Entry's Activities (0 to 3), oldest first`}]}}]},{name:`union`,raw:`'text' | 'category_id'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'category_id'`}]}],raw:`Pick<EntryRow, 'text' | 'category_id'>`},description:``},categories:{required:!0,tsType:{name:`unknown`},description:``},online:{required:!0,tsType:{name:`boolean`},description:``},onPick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(categoryId: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`categoryId`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},returnFocusTo:{required:!1,tsType:{name:`union`,raw:`HTMLElement | null`,elements:[{name:`HTMLElement`},{name:`null`}]},description:``}}}})))()}function Oe({date:e,timeZone:t,now:n,entries:r,known:i=r,categories:a,activities:s=[],slots:u=[],refreshedAt:p,connection:te=`online`,load:g=`ready`,actions:_,onPickDay:ce,onRetry:le,initialSheet:ue,initialText:de,initialEditId:pe,initialPickerId:me}){let y=o(),[x,S]=(0,F.useState)(ue?{mode:ue,opener:null}:null),[he,ge]=(0,F.useState)(!1),[ve,be]=(0,F.useState)(pe),[xe,C]=(0,F.useState)(me?{id:me,opener:null}:void 0),[w,T]=(0,F.useState)(null),E=(0,F.useRef)(null);(0,F.useLayoutEffect)(()=>{w&&E.current?.scrollIntoView?.({block:`nearest`})},[w]),(0,F.useEffect)(()=>{if(!he)return;let e=setTimeout(()=>ge(!1),2e3);return()=>clearTimeout(e)},[he]);let D=(0,F.useMemo)(()=>{let t=t=>async(...n)=>{T(null);let r=await t(...n);return!r.ok&&r.error===`entry_not_found`&&T(e),r};return{createEntry:_.createEntry,editEntry:t(_.editEntry),deleteEntry:t(_.deleteEntry),setEntryTag:t(_.setEntryTag),setEntryActivities:_.setEntryActivities&&t(_.setEntryActivities)}},[_,e]),O=te!==`offline`,k=ae(n,t),Ce=e===k,A=f(v(e,t).start,t),j=(0,F.useMemo)(()=>v(e,t),[e,t]),M=(0,F.useMemo)(()=>ie(r,j,n),[r,j,n]),Te=(0,F.useMemo)(()=>se(r,j,n),[r,j,n]),N=(0,F.useMemo)(()=>oe(r,j,n),[r,j,n]),P=(0,F.useMemo)(()=>[0,1,2,3,4,5,6].map(e=>{let i=re(A,e),a=v(i,t);return{date:i,start:a.start,logged:oe(r,a,n),span:a.end-a.start}}),[A,t,r,n]),De=(0,F.useMemo)(()=>new Map(a.map(e=>[e.id,e])),[a]),Oe=(0,F.useMemo)(()=>new Map(s.map(e=>[e.id,e])),[s]),Me=e=>[...new Set(e.activity_ids??[])].flatMap(e=>Oe.get(e)??[]),Ne=xe&&r.find(e=>e.id===xe.id),Pe=p?m(Date.parse(p),t):null,L=j.end-j.start,Fe=e=>`${e/L*100}%`,R=e=>{T(null),be(void 0),ce(e)},z=f(n,t),Ie=x?(0,I.jsx)(fe,{mode:x.mode,day:e,entries:i,timeZone:t,now:n,connection:te,loading:g===`loading`,activities:s,slots:u,initialText:de,returnFocusTo:x.opener,onSave:D.createEntry,onSaved:()=>{S(null),ge(!0)},onClose:()=>S(null)},x.mode.kind===`now`?`now`:`fill:${x.mode.start}`):Ne?(0,I.jsx)(Ee,{entry:Ne,categories:a,online:O,returnFocusTo:xe?.opener,onPick:e=>D.setEntryTag(Ne.id,e),onClose:()=>C(void 0)}):void 0;return(0,I.jsxs)(_e,{tab:`day`,busy:g===`loading`,overlay:Ie,fab:Ie?void 0:(0,I.jsx)(d,{onOpen:e=>S({mode:{kind:`now`},opener:e})}),children:[(0,I.jsx)(l,{state:te,refreshedAt:Pe}),(0,I.jsxs)(`header`,{className:`day-head`,children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`h1`,{children:Ce?`Today`:h(j.start,t,!0)}),(0,I.jsxs)(`p`,{className:`sub`,children:[Ce?`${h(j.start,t,!0)} · `:``,`week of `,je(A,t)]})]}),(0,I.jsxs)(`div`,{className:`wnav`,role:`group`,"aria-label":`Choose week`,children:[!Ce&&(0,I.jsx)(`button`,{className:`today-btn`,onClick:()=>R(k),children:`Today`}),y?(0,I.jsx)(c,{className:`icon-btn`,to:`/week`,"aria-label":`Week review`,children:(0,I.jsx)(ke,{})}):(0,I.jsx)(`a`,{className:`icon-btn`,href:`/week`,"aria-label":`Week review`,children:(0,I.jsx)(ke,{})}),(0,I.jsx)(`button`,{className:`icon-btn`,"aria-label":`Previous week`,onClick:()=>R(re(e,-7)),children:(0,I.jsx)(Ae,{left:!0})}),(0,I.jsx)(`button`,{className:`icon-btn`,"aria-label":`Next week`,disabled:A>=z,onClick:()=>{let t=re(e,7);R(t>k?k:t)},children:(0,I.jsx)(Ae,{})})]})]}),(0,I.jsx)(`nav`,{className:`strip`,"aria-label":`Days of the week`,children:P.map(n=>(0,I.jsxs)(`button`,{disabled:n.date>k,"aria-current":n.date===e?`date`:void 0,className:n.date===k?`today`:void 0,onClick:()=>R(n.date),children:[(0,I.jsx)(`span`,{children:new Intl.DateTimeFormat(`en-GB`,{timeZone:t,weekday:`short`}).format(n.start)}),` `,(0,I.jsx)(`b`,{children:new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`}).format(n.start)}),` `,(0,I.jsxs)(`span`,{className:`sr-only`,children:[new Intl.DateTimeFormat(`en-GB`,{timeZone:t,month:`short`}).format(n.start),n.date>k?``:`, ${ee(n.logged)} logged`]}),(0,I.jsx)(`span`,{className:`fill`,children:(0,I.jsx)(`span`,{style:{width:`${Math.min(n.logged/n.span,1)*100}%`}})})]},n.date))}),w===e&&(0,I.jsx)(`p`,{ref:E,className:`error notice`,role:`alert`,children:`This Entry was deleted.`}),(0,I.jsx)(`p`,{className:`status day-status`,"aria-live":`polite`,children:he?`Saved.`:``}),g===`loading`&&(0,I.jsx)(I.Fragment,{children:[1,2,3,4].map(e=>(0,I.jsx)(b,{style:{margin:`10px 0`}},e))}),g===`offline-earlier-week`&&(0,I.jsxs)(`div`,{className:`empty`,children:[`Earlier days need a connection.`,(0,I.jsx)(`div`,{children:(0,I.jsx)(`button`,{className:`secondary`,style:{marginTop:12},onClick:le,children:`Retry`})})]}),g===`session-lost-earlier-week`&&(0,I.jsx)(`div`,{className:`empty`,children:`Sign in to see earlier days.`}),g===`ready`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`div`,{className:`cover`,role:`img`,"aria-label":`Logged ${ee(N)} of the day`,children:Te.map(e=>{let t=e.categoryId?De.get(e.categoryId):void 0;return(0,I.jsx)(`span`,{style:{left:Fe(e.start-j.start),width:Fe(e.end-e.start),background:t?ne(t.name):`var(--neutral-bar)`}},e.start)})}),(0,I.jsxs)(`div`,{className:`axis`,"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`00`}),(0,I.jsx)(`span`,{children:`06`}),(0,I.jsx)(`span`,{children:`12`}),(0,I.jsx)(`span`,{children:`18`}),(0,I.jsx)(`span`,{children:`24`})]}),(0,I.jsxs)(`div`,{className:`day-sum`,children:[(0,I.jsxs)(`span`,{children:[`Logged `,ee(N)]}),(0,I.jsx)(ye,{time:Pe})]}),(0,I.jsx)(`section`,{className:`day-list`,"aria-label":`Entries on ${h(j.start,t,!0)}`,children:M.map(i=>{if(i.kind===`slot`){let r=M.length===1,a=i.end===n?`now`:i.end===j.end?`24:00`:m(i.end,t);return(0,I.jsxs)(`div`,{className:`slot`,children:[!r&&(0,I.jsxs)(`span`,{className:`when`,children:[m(i.start,t),`–`,a]}),(0,I.jsx)(`span`,{className:`what`,children:r?`Nothing logged`:`${ee(i.end-i.start)} unlogged`}),(0,I.jsx)(`button`,{className:`link`,"aria-label":`Fill ${m(i.start,t)}–${a}`,onClick:t=>S({mode:{kind:`fill`,start:i.start,end:i.end,day:e},opener:t.currentTarget}),children:`Fill`})]},`slot-${i.start}`)}let a=i.entry;return a.id===ve?(0,I.jsx)(Se,{entry:a,siblings:r,now:n,timeZone:t,online:O,activities:s,activityNames:Me(a).map(e=>e.name),onSetActivities:D.setEntryActivities&&(e=>D.setEntryActivities(a.id,e)),onSave:e=>D.editEntry(a.id,e),onDelete:()=>D.deleteEntry(a.id),onClose:()=>be(void 0)},a.id):(0,I.jsx)(we,{entry:a,category:a.category_id?De.get(a.category_id):void 0,activities:Me(a),timeZone:t,onEdit:()=>be(a.id),onTag:e=>C({id:a.id,opener:e})},a.id)})})]})]})}var F,I,ke,Ae,je;function Me(){return(Me=e((()=>{F=n(),i(),s(),a(),_(),p(),j(),Te(),u(),ue(),S(),ge(),ve(),me(),De(),he(),be(),g(),I=r(),ke=()=>(0,I.jsx)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,I.jsx)(`path`,{d:`M5 20V11M12 20V4M19 20v-6`})}),Ae=({left:e})=>(0,I.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,I.jsx)(`path`,{d:e?`M15 5l-7 7 7 7`:`M9 5l7 7-7 7`})}),je=(e,t)=>{let n=v(e,t).start,r=v(re(e,6),t).start,i=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:t,month:`short`}).format(e),a=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`}).format(e);return i(n)===i(r)?`${i(n)} ${a(n)}–${a(r)}`:`${i(n)} ${a(n)} – ${i(r)} ${a(r)}`},Oe.__docgenInfo={description:`The Day view (05-ui D5, AC-1.4): a week strip to pick the day, the day's coverage, its Entries in order with
Unlogged slots to Fill, inline edit and Tag, and a floating + to log now.`,methods:[],displayName:`DayView`,props:{date:{required:!0,tsType:{name:`string`},description:"The day shown, `YYYY-MM-DD`."},timeZone:{required:!0,tsType:{name:`string`},description:``},now:{required:!0,tsType:{name:`number`},description:``},entries:{required:!0,tsType:{name:`unknown`},description:`Entries that touch the day's week (for the strip and the list).`},known:{required:!1,tsType:{name:`unknown`},description:`Every Entry known on the phone, for the Log sheet's prefill, Recent chips and overlap check.`,defaultValue:{value:`entries`,computed:!1}},categories:{required:!0,tsType:{name:`unknown`},description:``},activities:{required:!1,tsType:{name:`unknown`},description:`All of mine, Active and merged, and the slot counts for the Log sheet's chips.`,defaultValue:{value:`[]`,computed:!1}},slots:{required:!1,tsType:{name:`unknown`},description:``,defaultValue:{value:`[]`,computed:!1}},refreshedAt:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:`ISO time of the last Local copy refresh; null = never.`},connection:{required:!1,tsType:{name:`union`,raw:`'online' | 'offline' | 'signed-out'`,elements:[{name:`literal`,value:`'online'`},{name:`literal`,value:`'offline'`},{name:`literal`,value:`'signed-out'`}]},description:``,defaultValue:{value:`'online'`,computed:!1}},load:{required:!1,tsType:{name:`union`,raw:`'ready' | 'loading' | 'offline-earlier-week' | 'session-lost-earlier-week'`,elements:[{name:`literal`,value:`'ready'`},{name:`literal`,value:`'loading'`},{name:`literal`,value:`'offline-earlier-week'`},{name:`literal`,value:`'session-lost-earlier-week'`}]},description:``,defaultValue:{value:`'ready'`,computed:!1}},actions:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  createEntry: (entry: NewEntry) => Promise<Result<unknown>>;
  editEntry: (id: string, fields: EntryFields) => Promise<Result<unknown>>;
  deleteEntry: (id: string) => Promise<Result<unknown>>;
  setEntryTag: (entryId: string, categoryId: string) => Promise<Result<unknown>>;
  /** Replaces the Entry's Activities (0 to 3 names; empty clears). Without it the editor has no Activity picker. */
  setEntryActivities?: (entryId: string, names: string[]) => Promise<Result<unknown>>;
}`,signature:{properties:[{key:`createEntry`,value:{name:`signature`,type:`function`,raw:`(entry: NewEntry) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`intersection`,raw:`EntryFields & Pick<Tables['entries']['Row'], 'id' | 'form_opened_at'>`,elements:[{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'id' | 'form_opened_at'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'form_opened_at'`}]}],raw:`Pick<Tables['entries']['Row'], 'id' | 'form_opened_at'>`}]},name:`entry`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`editEntry`,value:{name:`signature`,type:`function`,raw:`(id: string, fields: EntryFields) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`id`},{type:{name:`Pick`,elements:[{name:`signature['Tables']['entries']['Row']`,raw:`Tables['entries']['Row']`},{name:`union`,raw:`'text' | 'started_at' | 'ended_at' | 'time_zone'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'started_at'`},{name:`literal`,value:`'ended_at'`},{name:`literal`,value:`'time_zone'`}]}],raw:`Pick<Tables['entries']['Row'], 'text' | 'started_at' | 'ended_at' | 'time_zone'>`},name:`fields`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`deleteEntry`,value:{name:`signature`,type:`function`,raw:`(id: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`setEntryTag`,value:{name:`signature`,type:`function`,raw:`(entryId: string, categoryId: string) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`entryId`},{type:{name:`string`},name:`categoryId`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!0}},{key:`setEntryActivities`,value:{name:`signature`,type:`function`,raw:`(entryId: string, names: string[]) => Promise<Result<unknown>>`,signature:{arguments:[{type:{name:`string`},name:`entryId`},{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`names`}],return:{name:`Promise`,elements:[{name:`union`,raw:`{ ok: true; data: T } | { ok: false; error: ErrorKey }`,elements:[{name:`signature`,type:`object`,raw:`{ ok: true; data: T }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`true`,required:!0}},{key:`data`,value:{name:`unknown`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ ok: false; error: ErrorKey }`,signature:{properties:[{key:`ok`,value:{name:`literal`,value:`false`,required:!0}},{key:`error`,value:{name:`union`,raw:`ValidationKey | 'unknown' | 'session_lost' | 'server' | 'too_soon' | 'week_not_allowed'`,elements:[{name:`unknown[number]`,raw:`(typeof VALIDATION_KEYS)[number]`},{name:`literal`,value:`'unknown'`},{name:`literal`,value:`'session_lost'`},{name:`literal`,value:`'server'`},{name:`literal`,value:`'too_soon'`},{name:`literal`,value:`'week_not_allowed'`}],required:!0}}]}}]}],raw:`Promise<Result<unknown>>`}},required:!1},description:`Replaces the Entry's Activities (0 to 3 names; empty clears). Without it the editor has no Activity picker.`}]}},description:``},onPickDay:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(date: string) => void`,signature:{arguments:[{type:{name:`string`},name:`date`}],return:{name:`void`}}},description:``},onRetry:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},initialSheet:{required:!1,tsType:{name:`union`,raw:`{ kind: 'now' } | { kind: 'fill'; start: number; end: number; day: string }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: 'now' }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'now'`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: 'fill'; start: number; end: number; day: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`'fill'`,required:!0}},{key:`start`,value:{name:`number`,required:!0}},{key:`end`,value:{name:`number`,required:!0}},{key:`day`,value:{name:`string`,required:!0}}]}}]},description:`Start with a sheet, editor or Tag picker open (stories, Nudge).`},initialText:{required:!1,tsType:{name:`string`},description:``},initialEditId:{required:!1,tsType:{name:`string`},description:``},initialPickerId:{required:!1,tsType:{name:`string`},description:``}}}})))()}var Ne=t({EarlierDayOffline:()=>We,EarlierDaySignedOut:()=>Ge,EditActivity:()=>tt,EditActivityAdding:()=>$,EditActivityBlank:()=>et,EditActivityFull:()=>rt,EditActivityTooLong:()=>$e,EditInline:()=>Y,EmptyDay:()=>U,Fill:()=>q,FillFails:()=>J,Loading:()=>Ue,LogNow:()=>W,LogNowActivityChips:()=>Xe,LogNowPastDay:()=>K,LogNowTyping:()=>G,LongList:()=>Z,Offline:()=>qe,PastDay:()=>H,SignedOut:()=>Je,TagPickerOpen:()=>X,Today:()=>V,WithActivities:()=>Ye,__namedExportsOrder:()=>it,default:()=>He}),Pe,L,Fe,R,z,Ie,Le,Re,ze,B,Be,Ve,He,V,H,U,W,G,K,q,J,Y,X,Ue,We,Ge,Ke,Z,qe,Je,Q,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,$,it;function at(){return(at=e((()=>{Me(),{expect:Pe}=__STORYBOOK_MODULE_TEST__,L=(e,t)=>({id:e,name:t,description:t,status:`active`}),Fe=[L(`deep`,`Deep`),L(`shallow`,`Shallow`),L(`maintenance`,`Maintenance`),L(`recovery`,`Recovery`),L(`waste`,`Waste`)],R=(e,t,n,r,i,a)=>({id:e,text:n,started_at:`2026-11-${t}T${r}:00Z`,ended_at:`2026-11-${t}T${i}:00Z`,created_at:`2026-11-${t}T${i}:00Z`,time_zone:`UTC`,category_id:a,tag_source:a?`ai`:null,suggested_category_id:null,tagging_gave_up_at:null}),z=[R(`m1`,`09`,`Planning`,`16:00`,`18:00`,`deep`),R(`m2`,`09`,`Dinner`,`18:00`,`19:00`,`recovery`),R(`t1`,`10`,`Email triage`,`07:00`,`08:00`,`shallow`),R(`t2`,`10`,`Wrote design doc`,`08:00`,`10:00`,`deep`),R(`t3`,`10`,`Standup`,`10:00`,`10:15`,null),R(`t4`,`10`,`Lunch walk`,`11:45`,`12:45`,`recovery`),{...R(`t5`,`10`,`Parking permit`,`12:45`,`13:05`,null),tagging_gave_up_at:`2026-11-10T13:30:00Z`},R(`t6`,`10`,`Code review`,`13:05`,`14:25`,`deep`)],Ie=[{id:`ca`,name:`Company A`,status:`active`,merged_into_id:null},{id:`lu`,name:`Lunch`,status:`active`,merged_into_id:null},{id:`sp`,name:`Side project`,status:`active`,merged_into_id:null}],Le={t1:[`ca`],t2:[`ca`,`sp`],t4:[`lu`],t6:[`ca`],m1:[`sp`]},Re=z.map(e=>({...e,activity_ids:Le[e.id]??[]})),ze=[{activity_id:`ca`,dow:2,hour:14,n:6},{activity_id:`lu`,dow:2,hour:14,n:3},{activity_id:`sp`,dow:1,hour:20,n:2}],B=(e={ok:!0,data:null})=>()=>new Promise(t=>setTimeout(()=>t(e),600)),Be={createEntry:B(),editEntry:B(),deleteEntry:B(),setEntryTag:B(),setEntryActivities:B()},Ve=e=>Date.parse(e),He={title:`Screens/1 Day`,component:Oe,args:{date:`2026-11-10`,timeZone:`UTC`,now:Ve(`2026-11-10T14:35:00Z`),entries:z,categories:Fe,refreshedAt:`2026-11-10T14:30:00Z`,actions:Be,onPickDay:()=>{}},parameters:{docs:{description:{component:`The home screen (05-ui D5): a week strip, the day's coverage, its Entries with Unlogged slots to Fill, and a floating + to log now. Tap + or Fill to try the mock save.`}}}},V={},H={name:`Past day (Mon 9)`,args:{date:`2026-11-09`}},U={name:`Nothing logged`,args:{date:`2026-11-09`,entries:z.filter(e=>!e.id.startsWith(`m`))}},W={name:`Log now (+)`,args:{initialSheet:{kind:`now`}}},G={name:`Log now: typing`,args:{initialSheet:{kind:`now`},initialText:`Reading PR reviews`}},K={name:`Log now on a past day (Mon 9)`,args:{date:`2026-11-09`,initialSheet:{kind:`now`}}},q={name:`Fill a slot (Mon 9, 19:00–23:30)`,args:{date:`2026-11-09`,entries:[...z,R(`m3`,`09`,`Late call`,`23:30`,`23:50`,`shallow`)],initialSheet:{kind:`fill`,start:Ve(`2026-11-09T19:00:00Z`),end:Ve(`2026-11-09T23:30:00Z`),day:`2026-11-09`},initialText:`Reading`}},J={name:`Fill: save fails`,args:{...q.args,actions:{...Be,createEntry:B({ok:!1,error:`unknown`})}},parameters:{docs:{description:{story:`Tap Save to see "Needs a connection."; the text stays.`}}}},Y={name:`Edit an Entry inline`,args:{initialEditId:`t2`}},X={name:`Change a Tag`,args:{initialPickerId:`t3`}},Ue={args:{load:`loading`,refreshedAt:null}},We={name:`Earlier day: offline`,args:{date:`2026-10-21`,entries:[],load:`offline-earlier-week`,connection:`offline`}},Ge={name:`Earlier day: signed out`,args:{date:`2026-10-21`,entries:[],load:`session-lost-earlier-week`,connection:`signed-out`}},Ke=Array.from({length:14},(e,t)=>{let n=String(t+7).padStart(2,`0`);return R(`l${t}`,`10`,`Block ${t+1}`,`${n}:00`,`${n}:50`,t%3?`deep`:`shallow`)}),Z={name:`Long list (scrolled to the bottom)`,args:{entries:Ke,now:Ve(`2026-11-10T23:55:00Z`)},parameters:{docs:{description:{story:`Scrolled to the end, the last row sits fully above the + (issue #70).`}}},play:async({canvasElement:e})=>{let t=e.querySelector(`.phone-body`);t.scrollTop=t.scrollHeight,await new Promise(e=>setTimeout(e,300));let n=t.querySelectorAll(`.entry`),r=n[n.length-1].getBoundingClientRect(),i=e.querySelector(`.fab-dock`).getBoundingClientRect(),a=e.querySelector(`.fab`),o=i.top-a.offsetHeight-parseFloat(getComputedStyle(a).bottom);await Pe(r.bottom).toBeLessThanOrEqual(o)}},qe={args:{connection:`offline`}},Je={args:{connection:`signed-out`}},Q={entries:Re,activities:Ie,slots:ze},Ye={name:`With Activities: shown on each Entry`,args:Q},Xe={name:`With Activities: Log now chips`,args:{...Q,initialSheet:{kind:`now`}}},Ze=e=>({...Be,editEntry:()=>Promise.resolve({ok:!0,data:null}),setEntryActivities:()=>Promise.resolve({ok:!1,error:e})}),Qe=async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,100)),[...e.querySelectorAll(`.activity-picker button`)].find(e=>e.textContent===`+ Add`)?.click(),await new Promise(e=>setTimeout(e,50));let t=e.querySelector(`.activity-picker input`);Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`).set.call(t,`Side project`),t.dispatchEvent(new Event(`input`,{bubbles:!0})),await new Promise(e=>setTimeout(e,50)),[...e.querySelectorAll(`.activity-picker .row-actions button`)].find(e=>e.textContent===`Add`)?.click(),await new Promise(e=>setTimeout(e,50)),[...e.querySelectorAll(`.entry-edit .row-actions button`)].find(e=>e.textContent===`Save`)?.click(),await new Promise(e=>setTimeout(e,100))},$e={name:`With Activities: edit refused, name too long`,args:{...Q,initialEditId:`t2`,actions:Ze(`activity_name_too_long`)},play:Qe},et={name:`With Activities: edit refused, name blank`,args:{...Q,initialEditId:`t2`,actions:Ze(`activity_name_blank`)},play:Qe},tt={name:`With Activities: edit an Entry with two Activities`,args:{...Q,initialEditId:`t2`}},nt=Re.map(e=>e.id===`t2`?{...e,activity_ids:[`ca`,`lu`,`sp`]}:e),rt={name:`With Activities: edit an Entry at 3 (no + Add)`,args:{...Q,entries:nt,initialEditId:`t2`}},$={name:`With Activities: adding one`,args:{...Q,initialEditId:`t1`},play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,100)),[...e.querySelectorAll(`.activity-picker button`)].find(e=>e.textContent===`+ Add`)?.click(),await new Promise(e=>setTimeout(e,100))}},it=[`Today`,`PastDay`,`EmptyDay`,`LogNow`,`LogNowTyping`,`LogNowPastDay`,`Fill`,`FillFails`,`EditInline`,`TagPickerOpen`,`Loading`,`EarlierDayOffline`,`EarlierDaySignedOut`,`LongList`,`Offline`,`SignedOut`,`WithActivities`,`LogNowActivityChips`,`EditActivityTooLong`,`EditActivityBlank`,`EditActivity`,`EditActivityFull`,`EditActivityAdding`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Past day (Mon 9)',
  args: {
    date: '2026-11-09'
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Nothing logged',
  args: {
    date: '2026-11-09',
    entries: entries.filter(e => !e.id.startsWith('m'))
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Log now (+)',
  args: {
    initialSheet: {
      kind: 'now'
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Log now: typing',
  args: {
    initialSheet: {
      kind: 'now'
    },
    initialText: 'Reading PR reviews'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Log now on a past day (Mon 9)',
  args: {
    date: '2026-11-09',
    initialSheet: {
      kind: 'now'
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Fill a slot (Mon 9, 19:00–23:30)',
  args: {
    date: '2026-11-09',
    entries: [...entries, entry('m3', '09', 'Late call', '23:30', '23:50', 'shallow')],
    initialSheet: {
      kind: 'fill',
      start: at('2026-11-09T19:00:00Z'),
      end: at('2026-11-09T23:30:00Z'),
      day: '2026-11-09'
    },
    initialText: 'Reading'
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Fill: save fails',
  args: {
    ...Fill.args,
    actions: {
      ...actions,
      createEntry: later({
        ok: false,
        error: 'unknown'
      })
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Tap Save to see "Needs a connection."; the text stays.'
      }
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Edit an Entry inline',
  args: {
    initialEditId: 't2'
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Change a Tag',
  args: {
    initialPickerId: 't3'
  }
}`,...X.parameters?.docs?.source}}},Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
  args: {
    load: 'loading',
    refreshedAt: null
  }
}`,...Ue.parameters?.docs?.source}}},We.parameters={...We.parameters,docs:{...We.parameters?.docs,source:{originalSource:`{
  name: 'Earlier day: offline',
  args: {
    date: '2026-10-21',
    entries: [],
    load: 'offline-earlier-week',
    connection: 'offline'
  }
}`,...We.parameters?.docs?.source}}},Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: 'Earlier day: signed out',
  args: {
    date: '2026-10-21',
    entries: [],
    load: 'session-lost-earlier-week',
    connection: 'signed-out'
  }
}`,...Ge.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Long list (scrolled to the bottom)',
  args: {
    entries: long,
    now: at('2026-11-10T23:55:00Z')
  },
  parameters: {
    docs: {
      description: {
        story: 'Scrolled to the end, the last row sits fully above the + (issue #70).'
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const body = canvasElement.querySelector('.phone-body') as HTMLElement;
    body.scrollTop = body.scrollHeight;
    await new Promise(r => setTimeout(r, 300));
    const rows = body.querySelectorAll('.entry');
    const last = rows[rows.length - 1].getBoundingClientRect();
    // The + hides on scroll down, so measure where it sits when shown: its top edge is size + margin above the dock.
    const dock = (canvasElement.querySelector('.fab-dock') as HTMLElement).getBoundingClientRect();
    const fab = canvasElement.querySelector('.fab') as HTMLElement;
    const shownTop = dock.top - fab.offsetHeight - parseFloat(getComputedStyle(fab).bottom);
    await expect(last.bottom).toBeLessThanOrEqual(shownTop);
  }
}`,...Z.parameters?.docs?.source}}},qe.parameters={...qe.parameters,docs:{...qe.parameters?.docs,source:{originalSource:`{
  args: {
    connection: 'offline'
  }
}`,...qe.parameters?.docs?.source}}},Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  args: {
    connection: 'signed-out'
  }
}`,...Je.parameters?.docs?.source}}},Ye.parameters={...Ye.parameters,docs:{...Ye.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: shown on each Entry',
  args: withActivities
}`,...Ye.parameters?.docs?.source}}},Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: Log now chips',
  args: {
    ...withActivities,
    initialSheet: {
      kind: 'now'
    }
  }
}`,...Xe.parameters?.docs?.source}}},$e.parameters={...$e.parameters,docs:{...$e.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit refused, name too long',
  args: {
    ...withActivities,
    initialEditId: 't2',
    actions: setActivityFails('activity_name_too_long')
  },
  play: saveWithNewActivity
}`,...$e.parameters?.docs?.source}}},et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit refused, name blank',
  args: {
    ...withActivities,
    initialEditId: 't2',
    actions: setActivityFails('activity_name_blank')
  },
  play: saveWithNewActivity
}`,...et.parameters?.docs?.source}}},tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit an Entry with two Activities',
  args: {
    ...withActivities,
    initialEditId: 't2'
  }
}`,...tt.parameters?.docs?.source}}},rt.parameters={...rt.parameters,docs:{...rt.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: edit an Entry at 3 (no + Add)',
  args: {
    ...withActivities,
    entries: threeActivities,
    initialEditId: 't2'
  }
}`,...rt.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'With Activities: adding one',
  args: {
    ...withActivities,
    initialEditId: 't1'
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    await new Promise(r => setTimeout(r, 100));
    [...canvasElement.querySelectorAll<HTMLButtonElement>('.activity-picker button')].find(b => b.textContent === '+ Add')?.click();
    await new Promise(r => setTimeout(r, 100));
  }
}`,...$.parameters?.docs?.source}}}})))()}export{at as n,Ne as t};