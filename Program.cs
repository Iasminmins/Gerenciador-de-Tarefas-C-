using System;

namespace GerenciadorTarefas
{
    class Tarefa
    {
        public int Id { get; set; }
        public string Titulo { get; set; }
        public bool Concluida { get; set; }
        public DateTime DataCriacao { get; set; }

        public Tarefa(int id, string titulo)
        {
            Id = id;
            Titulo = titulo;
            Concluida = false;
            DataCriacao = DateTime.Now;
        }

        public override string ToString()
        {
            string status = Concluida ? "[X]" : "[ ]";
            return $"{status} {Id}. {Titulo} (Criada em: {DataCriacao:dd/MM/yyyy HH:mm})";
        }
    }

    class Program
    {
        static List<Tarefa> tarefas = new List<Tarefa>();
        static int proximoId = 1;

        static void Main(string[] args)
        {
            Console.WriteLine("╔════════════════════════════════════════╗");
            Console.WriteLine("║     GERENCIADOR DE TAREFAS v1.0        ║");
            Console.WriteLine("╚════════════════════════════════════════╝");
            Console.WriteLine();

            bool executando = true;

            while (executando)
            {
                MostrarMenu();
                string opcao = Console.ReadLine() ?? "";

                switch (opcao)
                {
                    case "1":
                        AdicionarTarefa();
                        break;
                    case "2":
                        ListarTarefas();
                        break;
                    case "3":
                        MarcarConcluida();
                        break;
                    case "4":
                        RemoverTarefa();
                        break;
                    case "5":
                        MostrarEstatisticas();
                        break;
                    case "0":
                        executando = false;
                        Console.WriteLine("\nObrigado por usar o Gerenciador de Tarefas!");
                        break;
                    default:
                        Console.WriteLine("\nOpção inválida! Tente novamente.");
                        break;
                }
            }
        }

        static void MostrarMenu()
        {
            Console.WriteLine("\n┌──────────────────────────────┐");
            Console.WriteLine("│           MENU               │");
            Console.WriteLine("├──────────────────────────────┤");
            Console.WriteLine("│  1. Adicionar tarefa         │");
            Console.WriteLine("│  2. Listar tarefas           │");
            Console.WriteLine("│  3. Marcar como concluída    │");
            Console.WriteLine("│  4. Remover tarefa           │");
            Console.WriteLine("│  5. Ver estatísticas         │");
            Console.WriteLine("│  0. Sair                     │");
            Console.WriteLine("└──────────────────────────────┘");
            Console.Write("\nEscolha uma opção: ");
        }

        static void AdicionarTarefa()
        {
            Console.Write("\nDigite o título da tarefa: ");
            string titulo = Console.ReadLine() ?? "";

            if (string.IsNullOrWhiteSpace(titulo))
            {
                Console.WriteLine("Título não pode ser vazio!");
                return;
            }

            var tarefa = new Tarefa(proximoId++, titulo);
            tarefas.Add(tarefa);
            Console.WriteLine($"\n✓ Tarefa '{titulo}' adicionada com sucesso!");
        }

        static void ListarTarefas()
        {
            Console.WriteLine("\n═══════════ SUAS TAREFAS ═══════════");

            if (tarefas.Count == 0)
            {
                Console.WriteLine("Nenhuma tarefa cadastrada.");
                return;
            }

            foreach (var tarefa in tarefas)
            {
                Console.WriteLine(tarefa);
            }
            Console.WriteLine("════════════════════════════════════");
        }

        static void MarcarConcluida()
        {
            ListarTarefas();

            if (tarefas.Count == 0) return;

            Console.Write("\nDigite o ID da tarefa concluída: ");
            if (int.TryParse(Console.ReadLine(), out int id))
            {
                var tarefa = tarefas.Find(t => t.Id == id);
                if (tarefa != null)
                {
                    tarefa.Concluida = true;
                    Console.WriteLine($"\n✓ Tarefa '{tarefa.Titulo}' marcada como concluída!");
                }
                else
                {
                    Console.WriteLine("Tarefa não encontrada!");
                }
            }
            else
            {
                Console.WriteLine("ID inválido!");
            }
        }

        static void RemoverTarefa()
        {
            ListarTarefas();

            if (tarefas.Count == 0) return;

            Console.Write("\nDigite o ID da tarefa a remover: ");
            if (int.TryParse(Console.ReadLine(), out int id))
            {
                var tarefa = tarefas.Find(t => t.Id == id);
                if (tarefa != null)
                {
                    tarefas.Remove(tarefa);
                    Console.WriteLine($"\n✓ Tarefa '{tarefa.Titulo}' removida com sucesso!");
                }
                else
                {
                    Console.WriteLine("Tarefa não encontrada!");
                }
            }
            else
            {
                Console.WriteLine("ID inválido!");
            }
        }

        static void MostrarEstatisticas()
        {
            Console.WriteLine("\n═══════════ ESTATÍSTICAS ═══════════");

            int total = tarefas.Count;
            int concluidas = tarefas.Count(t => t.Concluida);
            int pendentes = total - concluidas;
            double percentual = total > 0 ? (double)concluidas / total * 100 : 0;

            Console.WriteLine($"📊 Total de tarefas:    {total}");
            Console.WriteLine($"✅ Concluídas:          {concluidas}");
            Console.WriteLine($"⏳ Pendentes:           {pendentes}");
            Console.WriteLine($"📈 Progresso:           {percentual:F1}%");

            // Barra de progresso visual
            Console.Write("   [");
            int barraCheia = (int)(percentual / 5);
            Console.Write(new string('█', barraCheia));
            Console.Write(new string('░', 20 - barraCheia));
            Console.WriteLine("]");

            Console.WriteLine("════════════════════════════════════");
        }
    }
}
