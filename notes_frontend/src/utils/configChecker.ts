import { validateSupabaseConfig } from './supabase'
import { supabase } from '../contexts/AuthContext'

/**
 * Development configuration checker
 * Helps developers validate their Supabase setup
 */
export class ConfigChecker {
  private static instance: ConfigChecker
  private hasChecked = false

  public static getInstance(): ConfigChecker {
    if (!ConfigChecker.instance) {
      ConfigChecker.instance = new ConfigChecker()
    }
    return ConfigChecker.instance
  }

  /**
   * Run comprehensive configuration checks
   * Only runs once per session in development
   */
  public async runChecks(): Promise<void> {
    if (this.hasChecked || import.meta.env.PROD) {
      return
    }

    this.hasChecked = true
    console.group('🔧 Notes App Configuration Check')

    try {
      // 1. Environment variables check
      this.checkEnvironmentVariables()

      // 2. Supabase connection check
      await this.checkSupabaseConnection()

      // 3. Database structure check
      await this.checkDatabaseStructure()

      console.log('✅ Configuration check completed')
    } catch (error) {
      console.error('❌ Configuration check failed:', error)
    } finally {
      console.groupEnd()
    }
  }

  /**
   * Check environment variables
   */
  private checkEnvironmentVariables(): void {
    console.log('📋 Checking environment variables...')
    
    const validation = validateSupabaseConfig()
    
    if (validation.isValid) {
      console.log('✅ Environment variables configured correctly')
    } else {
      console.warn('⚠️  Environment configuration issues:')
      validation.missing.forEach(variable => {
        console.warn(`   - ${variable} is missing or using placeholder value`)
      })
      console.warn('   📖 See README.md for setup instructions')
    }
  }

  /**
   * Check Supabase connection
   */
  private async checkSupabaseConnection(): Promise<void> {
    console.log('🔌 Testing Supabase connection...')
    
    try {
      const { data, error } = await supabase.auth.getSession()
      
      if (error && error.message.includes('Invalid API key')) {
        console.warn('⚠️  Supabase connection failed: Invalid API key')
        console.warn('   🔑 Check your VITE_SUPABASE_ANON_KEY in .env')
        return
      }
      
      console.log('✅ Supabase connection successful')
    } catch (error) {
      console.warn('⚠️  Supabase connection failed:', error)
    }
  }

  /**
   * Check database structure
   */
  private async checkDatabaseStructure(): Promise<void> {
    console.log('🗄️  Checking database structure...')
    
    try {
      // Try to query the notes table structure
      const { data, error } = await supabase
        .from('notes')
        .select('id')
        .limit(1)
      
      if (error) {
        if (error.message.includes('relation "notes" does not exist')) {
          console.warn('⚠️  Notes table not found')
          console.warn('   📊 Run the database setup SQL from setup-database.sql')
          return
        } else if (error.message.includes('permission denied')) {
          console.warn('⚠️  Database permissions issue')
          console.warn('   🔒 Check Row Level Security policies are configured')
          return
        }
      }
      
      console.log('✅ Database structure looks good')
    } catch (error) {
      console.warn('⚠️  Database structure check failed:', error)
    }
  }

  /**
   * Display setup help in console
   */
  public displaySetupHelp(): void {
    if (import.meta.env.PROD) return

    console.group('🚀 Notes App Setup Help')
    console.log('Need help setting up? Follow these steps:')
    console.log('')
    console.log('1. 📁 Configure environment variables in .env')
    console.log('   cp .env.example .env')
    console.log('   # Edit .env with your Supabase credentials')
    console.log('')
    console.log('2. 🗄️  Set up database schema')
    console.log('   # Go to Supabase Dashboard > SQL Editor')
    console.log('   # Run the SQL from setup-database.sql')
    console.log('')
    console.log('3. 🔐 Configure authentication')
    console.log('   # Go to Authentication > URL Configuration')
    console.log('   # Add http://localhost:3000/** to redirect URLs')
    console.log('')
    console.log('📖 See README.md for detailed instructions')
    console.groupEnd()
  }
}

/**
 * Initialize configuration checker in development
 */
export const initConfigChecker = (): void => {
  if (import.meta.env.DEV) {
    const checker = ConfigChecker.getInstance()
    
    // Run checks after a short delay to avoid blocking initial render
    setTimeout(() => {
      checker.runChecks()
    }, 1000)
    
    // Show help if configuration seems incomplete
    const validation = validateSupabaseConfig()
    if (!validation.isValid) {
      setTimeout(() => {
        checker.displaySetupHelp()
      }, 2000)
    }
  }
}
