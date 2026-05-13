// ============================================================
// Tipos do ERP OCF
// ============================================================

export type Papel = 'admin' | 'gerente' | 'operador'

export interface Perfil {
  id: string
  nome: string
  email: string
  cargo?: string
  papel: Papel
  ativo: boolean
  criado_em: string
  atualizado_em: string
}

export interface Cliente {
  id: string
  nome: string
  email?: string
  telefone?: string
  cpf_cnpj?: string
  tipo: 'pessoa_fisica' | 'pessoa_juridica'
  endereco?: string
  cidade?: string
  estado?: string
  cep?: string
  ativo: boolean
  observacoes?: string
  criado_em: string
  atualizado_em: string
}

export interface Fornecedor {
  id: string
  nome: string
  email?: string
  telefone?: string
  cnpj?: string
  contato?: string
  endereco?: string
  cidade?: string
  estado?: string
  cep?: string
  ativo: boolean
  observacoes?: string
  criado_em: string
  atualizado_em: string
}

export interface CategoriaProduto {
  id: string
  nome: string
  descricao?: string
}

export interface Produto {
  id: string
  codigo?: string
  nome: string
  descricao?: string
  categoria_id?: string
  fornecedor_id?: string
  preco_custo: number
  preco_venda: number
  estoque_atual: number
  estoque_minimo: number
  unidade: string
  ativo: boolean
  criado_em: string
  atualizado_em: string
  categorias_produto?: CategoriaProduto
  fornecedores?: Fornecedor
}

export type StatusPedido = 'rascunho' | 'confirmado' | 'em_producao' | 'enviado' | 'entregue' | 'cancelado'

export interface ItemPedido {
  id: string
  pedido_id: string
  produto_id: string
  quantidade: number
  preco_unitario: number
  desconto: number
  subtotal: number
  produtos?: Produto
}

export interface Pedido {
  id: string
  numero: number
  cliente_id?: string
  status: StatusPedido
  data_pedido: string
  data_entrega?: string
  subtotal: number
  desconto: number
  total: number
  observacoes?: string
  criado_por?: string
  criado_em: string
  atualizado_em: string
  clientes?: Cliente
  itens_pedido?: ItemPedido[]
}

export type TipoConta = 'corrente' | 'poupanca' | 'caixa' | 'cartao'

export interface Conta {
  id: string
  nome: string
  tipo: TipoConta
  saldo_inicial: number
  saldo_atual: number
  ativo: boolean
}

export type TipoLancamento = 'receita' | 'despesa'
export type StatusLancamento = 'pendente' | 'pago' | 'cancelado'

export interface Lancamento {
  id: string
  tipo: TipoLancamento
  descricao: string
  valor: number
  data_vencimento: string
  data_pagamento?: string
  status: StatusLancamento
  conta_id?: string
  categoria?: string
  pedido_id?: string
  cliente_id?: string
  fornecedor_id?: string
  observacoes?: string
  criado_por?: string
  criado_em: string
  atualizado_em: string
  contas?: Conta
  clientes?: Cliente
  fornecedores?: Fornecedor
}
