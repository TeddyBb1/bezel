/**
 * TreeView — hierarchy browser: folders, org units, nested resources.
 * Controlled selection; expansion is internal (defaultExpanded seeds it).
 * Keyboard (ARIA tree pattern): ↑/↓ move through visible rows, → expands
 * or enters, ← collapses or exits, Enter/Space selects.
 *
 * When NOT to use: flat lists (Table/list); two levels that could be
 * grouped headings (Table with sections); navigation menus (sidebar nav).
 */
import { useMemo, useState } from "react";
import { Icon } from "./Icon";
import "./tree.css";

export interface TreeNode {
  id: string;
  label: string;
  /** Right-aligned mono annotation, e.g. a count. */
  count?: number;
  children?: TreeNode[];
}

export interface TreeViewProps {
  nodes: TreeNode[];
  selectedId?: string;
  onSelect: (id: string) => void;
  defaultExpanded?: string[];
  "aria-label": string;
}

interface FlatRow {
  node: TreeNode;
  depth: number;
  parentId: string | null;
}

export function TreeView({ nodes, selectedId, onSelect, defaultExpanded = [], "aria-label": ariaLabel }: TreeViewProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded));

  const visible = useMemo(() => {
    const rows: FlatRow[] = [];
    function walk(list: TreeNode[], depth: number, parentId: string | null) {
      for (const node of list) {
        rows.push({ node, depth, parentId });
        if (node.children && expanded.has(node.id)) walk(node.children, depth + 1, node.id);
      }
    }
    walk(nodes, 0, null);
    return rows;
  }, [nodes, expanded]);

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function focusRow(id: string) {
    document.getElementById(`bz-tree-row-${id}`)?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent, row: FlatRow, index: number) {
    const { node } = row;
    const hasChildren = (node.children?.length ?? 0) > 0;
    if (e.key === "ArrowDown" && index < visible.length - 1) {
      e.preventDefault();
      focusRow(visible[index + 1].node.id);
    } else if (e.key === "ArrowUp" && index > 0) {
      e.preventDefault();
      focusRow(visible[index - 1].node.id);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (hasChildren && !expanded.has(node.id)) toggle(node.id);
      else if (hasChildren) focusRow(node.children![0].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (hasChildren && expanded.has(node.id)) toggle(node.id);
      else if (row.parentId) focusRow(row.parentId);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(node.id);
    }
  }

  return (
    <ul role="tree" aria-label={ariaLabel} className="bz-tree">
      {visible.map((row, index) => {
        const { node, depth } = row;
        const hasChildren = (node.children?.length ?? 0) > 0;
        const isExpanded = hasChildren ? expanded.has(node.id) : undefined;
        return (
          <li key={node.id} role="none">
            <button
              type="button"
              id={`bz-tree-row-${node.id}`}
              role="treeitem"
              aria-level={depth + 1}
              aria-expanded={isExpanded}
              aria-selected={node.id === selectedId}
              data-selected={node.id === selectedId || undefined}
              tabIndex={node.id === (selectedId ?? visible[0]?.node.id) ? 0 : -1}
              className="bz-tree__row"
              style={{ paddingLeft: `calc(var(--bz-space-2) + ${depth} * var(--bz-space-4))` }}
              onClick={() => {
                if (hasChildren) toggle(node.id);
                onSelect(node.id);
              }}
              onKeyDown={(e) => onKeyDown(e, row, index)}
            >
              <span className="bz-tree__chevron" aria-hidden="true">
                {hasChildren && <Icon name="chevron-right" />}
              </span>
              {node.label}
              {node.count != null && <span className="bz-tree__count">{node.count}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
